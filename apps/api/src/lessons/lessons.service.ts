import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LessonStatus, VehicleType, PaymentMethod } from '@prisma/client';
import { PaymentsService } from '../payments/payments.service';

@Injectable()
export class LessonsService {
    constructor(
        private prisma: PrismaService,
        private paymentsService: PaymentsService,
    ) { }

    async create(studentId: string, data: { instructorId: string; scheduledAt: Date; category: VehicleType }) {
        const instructor = await this.prisma.instructorProfile.findUnique({
            where: { id: data.instructorId },
            include: { availability: true },
        });
        if (!instructor) throw new NotFoundException('Instructor not found');

        // 1. Validate Availability (Day of Week and Time)
        const dayOfWeek = data.scheduledAt.getDay(); // 0 = Sunday
        const timeString = data.scheduledAt.toTimeString().slice(0, 5); // "HH:MM"

        const isAvailable = instructor.availability.some(slot =>
            slot.dayOfWeek === dayOfWeek &&
            timeString >= slot.startTime &&
            timeString < slot.endTime // Assuming 1 hour lessons, must start before end time
        );

        if (!isAvailable) {
            throw new BadRequestException('Instructor is not available at this time');
        }

        // 2. Validate Double Booking
        const conflict = await this.prisma.lesson.findFirst({
            where: {
                instructorId: data.instructorId,
                status: { not: LessonStatus.CANCELED },
                scheduledAt: data.scheduledAt, // Exact match for now (assuming fixed slots)
            },
        });

        if (conflict) {
            throw new BadRequestException('This time slot is already booked');
        }

        return this.prisma.lesson.create({
            data: {
                studentId,
                instructorId: data.instructorId,
                scheduledAt: data.scheduledAt,
                price: instructor.hourlyRate,
                category: data.category,
                status: LessonStatus.REQUESTED,
            },
        });
    }

    async findAll(userId: string, role: 'STUDENT' | 'INSTRUCTOR') {
        if (role === 'STUDENT') {
            return this.prisma.lesson.findMany({
                where: { student: { userId } },
                include: { instructor: { include: { user: true } } },
            });
        } else {
            return this.prisma.lesson.findMany({
                where: { instructor: { userId } },
                include: { student: { include: { user: true } } },
            });
        }
    }

    async findOne(id: string) {
        return this.prisma.lesson.findUnique({
            where: { id },
            include: { instructor: { include: { user: true } }, student: { include: { user: true } }, transactions: true },
        });
    }

    async updateStatus(id: string, status: LessonStatus, userId: string) {
        const lesson = await this.prisma.lesson.findUnique({ where: { id } });
        if (!lesson) throw new NotFoundException('Lesson not found');

        return this.prisma.lesson.update({
            where: { id },
            data: { status },
        });
    }

    async cancelLesson(id: string, userId: string, reason: string) {
        const lesson = await this.prisma.lesson.findUnique({
            where: { id },
            include: { transactions: true }
        });
        if (!lesson) throw new NotFoundException('Lesson not found');

        // Check 24h rule
        const now = new Date();
        const lessonDate = new Date(lesson.scheduledAt);
        const hoursDiff = (lessonDate.getTime() - now.getTime()) / (1000 * 60 * 60);

        let refundStatus = 'NO_REFUND';
        if (hoursDiff > 24 && lesson.status === LessonStatus.PAID) {
            refundStatus = 'FULL_REFUND';
            // Trigger refund in PaymentGateway (not implemented yet, but logic is here)
            // await this.paymentsService.refund(lesson.transactions[0].id);
        }

        return this.prisma.lesson.update({
            where: { id },
            data: {
                status: LessonStatus.CANCELED,
                cancellationReason: `${reason} (Refund: ${refundStatus})`,
                cancelledBy: userId,
            },
        });
    }

    async pay(id: string, method: PaymentMethod, installments: number = 1) {
        return this.paymentsService.processPayment(id, method, installments);
    }

    async startLesson(id: string, lat: number, lng: number) {
        // TODO: Validate if user is instructor or if distance is correct (mocked for now)
        return this.prisma.lesson.update({
            where: { id },
            data: {
                status: 'IN_PROGRESS' as any,
                startedAt: new Date(),
                startLat: lat,
                startLng: lng,
            } as any,
        });
    }

    async finishLesson(id: string, lat: number, lng: number) {
        return this.prisma.lesson.update({
            where: { id },
            data: {
                status: LessonStatus.DONE,
                finishedAt: new Date(),
                endLat: lat,
                endLng: lng,
            } as any,
        });
    }
}
