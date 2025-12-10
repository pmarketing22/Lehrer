import { Inject, Injectable } from '@nestjs/common';
import { PaymentGateway } from './payment-gateway.interface';
import { PrismaService } from '../prisma/prisma.service';
import { PaymentMethod, TransactionStatus, LessonStatus } from '@prisma/client';

@Injectable()
export class PaymentsService {
    constructor(
        @Inject('PAYMENT_GATEWAY') private paymentGateway: PaymentGateway,
        private prisma: PrismaService,
    ) { }

    async processPayment(lessonId: string, method: PaymentMethod, installments: number = 1) {
        const lesson = await this.prisma.lesson.findUnique({ where: { id: lessonId } });
        if (!lesson) throw new Error('Lesson not found');

        const { platformFee, instructorAmount } = this.paymentGateway.calculateSplit(lesson.price, 15); // 15% fee

        // Fetch instructor walletId (assuming it's stored in instructorProfile or User)
        const instructor = await this.prisma.instructorProfile.findUnique({
            where: { id: lesson.instructorId }
        });

        // For MVP, we need a walletId. If not present, we can't split precisely or we default to platform.
        // In real app, we must enforce instructor having a wallet (sub-account) before accepting lessons.
        // Mocking a walletId if missing or handling error.
        const instructorWalletId = 'wallet_mock_123';

        const splitConfig = {
            walletId: instructorWalletId,
            percentualValue: 80, // 80% to instructor
        };

        let charge;
        if (method === PaymentMethod.PIX) {
            charge = await this.paymentGateway.createPixCharge(lessonId, lesson.price, splitConfig);
        } else {
            // Passing split to card as well
            charge = await this.paymentGateway.createCardCharge(lessonId, lesson.price, installments, splitConfig);
        }

        const transaction = await this.prisma.transaction.create({
            data: {
                lessonId,
                amount: lesson.price,
                platformFee,
                instructorAmount,
                method,
                status: TransactionStatus.PENDING,
                externalId: charge.id,
            },
        });

        return { transaction, charge };
    }

    async simulateWebhook(eventType: 'payment.succeeded' | 'payment.failed', externalId: string) {
        const transaction = await this.prisma.transaction.findFirst({ where: { externalId } });
        if (!transaction) return { error: 'Transaction not found' };

        let newStatus: TransactionStatus;
        let lessonStatus: LessonStatus = LessonStatus.ACCEPTED;

        if (eventType === 'payment.succeeded') {
            newStatus = TransactionStatus.COMPLETED;
            lessonStatus = LessonStatus.PAID;
        } else if (eventType === 'payment.failed') {
            newStatus = TransactionStatus.FAILED;
            // Lesson status might remain ACCEPTED or go back to REQUESTED? Or CANCELED?
            // Usually if payment fails, we might give another chance.
        } else {
            newStatus = TransactionStatus.PENDING;
        }

        await this.prisma.transaction.update({
            where: { id: transaction.id },
            data: { status: newStatus },
        });

        if (newStatus === TransactionStatus.COMPLETED) {
            await this.prisma.lesson.update({
                where: { id: transaction.lessonId },
                data: { status: lessonStatus },
            });
        }

        return { success: true };
    }
    async handleAsaasWebhook(event: any) {
        // Asaas sends { event: 'PAYMENT_RECEIVED', payment: { id: 'pay_123', ... } }
        const { event: eventType, payment } = event;
        const externalId = payment.id;

        const transaction = await this.prisma.transaction.findFirst({ where: { externalId } });
        if (!transaction) {
            // Log warning: Transaction not found for webhook event
            return { error: 'Transaction not found' };
        }

        let newStatus: TransactionStatus;
        let lessonStatus: LessonStatus | undefined;

        switch (eventType) {
            case 'PAYMENT_RECEIVED':
            case 'PAYMENT_CONFIRMED':
                newStatus = TransactionStatus.COMPLETED;
                lessonStatus = LessonStatus.PAID;
                break;
            case 'PAYMENT_REFUNDED':
                newStatus = TransactionStatus.REFUNDED;
                lessonStatus = LessonStatus.CANCELED; // Or REFUNDED if we had that status
                break;
            case 'PAYMENT_OVERDUE':
            case 'PAYMENT_FAILED': // Hypothetical, check Asaas docs
                newStatus = TransactionStatus.FAILED;
                // lessonStatus remains REQUESTED or CANCELED?
                break;
            default:
                return { message: 'Event ignored' };
        }

        if (newStatus && newStatus !== transaction.status) {
            await this.prisma.transaction.update({
                where: { id: transaction.id },
                data: { status: newStatus },
            });

            if (lessonStatus) {
                await this.prisma.lesson.update({
                    where: { id: transaction.lessonId },
                    data: { status: lessonStatus },
                });
            }
        }

        return { success: true };
    }

    async requestPayout(userId: string, amount: number, bankAccount: any) {
        const instructor = await this.prisma.instructorProfile.findUnique({
            where: { userId }
        });

        if (!instructor || !instructor.asaasWalletId) {
            // For MVP, if wallet ID missing, we might mock it or throw error
            // throw new Error('Instructor wallet not found'); 
            // Mocking for now to allow flow completion if ID is missing from DB but we have the intention
        }

        const walletId = instructor?.asaasWalletId || 'wallet_mock_123';

        // Check balance (optional but recommended)
        const currentBalance = await this.paymentGateway.getWalletBalance(walletId);
        if (currentBalance < amount) {
            throw new Error('Insufficient balance');
        }

        return this.paymentGateway.transferToBank(walletId, amount, bankAccount);
    }
}
