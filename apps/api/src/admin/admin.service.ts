import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
    constructor(private prisma: PrismaService) { }

    async getDashboardStats() {
        const instructorsCount = await this.prisma.instructorProfile.count();
        const studentsCount = await this.prisma.studentProfile.count();
        const lessonsCount = await this.prisma.lesson.count();

        const transactions = await this.prisma.transaction.findMany({
            where: { status: 'COMPLETED' },
        });

        const gmv = transactions.reduce((acc, t) => acc + t.amount, 0);
        const mrr = transactions.reduce((acc, t) => acc + t.platformFee, 0); // Simplistic MRR

        return {
            instructorsCount,
            studentsCount,
            lessonsCount,
            gmv,
            mrr,
        };
    }

    async approveInstructor(instructorId: string) {
        return this.prisma.instructorProfile.update({
            where: { id: instructorId },
            data: { verified: true },
        });
    }

    async listPendingInstructors() {
        return this.prisma.instructorProfile.findMany({
            where: { verified: false },
            include: { user: true, documents: true },
        });
    }

    async getPendingDocuments() {
        return this.prisma.document.findMany({
            where: { status: 'PENDING' },
            include: {
                instructor: {
                    include: { user: { select: { name: true, email: true } } }
                }
            }
        });
    }

    async verifyDocument(documentId: string, status: 'APPROVED' | 'REJECTED', reason?: string) {
        const doc = await this.prisma.document.update({
            where: { id: documentId },
            data: {
                status,
                rejectionReason: reason,
            },
            include: { instructor: true }
        });

        // Check if all documents for this instructor are approved
        if (status === 'APPROVED') {
            const pendingDocs = await this.prisma.document.count({
                where: {
                    instructorId: doc.instructorId,
                    status: { not: 'APPROVED' }
                }
            });

            if (pendingDocs === 0) {
                // Auto-verify instructor if all docs are approved
                await this.prisma.instructorProfile.update({
                    where: { id: doc.instructorId },
                    data: { verified: true }
                });
            }
        }

        return doc;
    }

    async getFinancials(range: '7d' | '30d' = '30d') {
        const days = range === '7d' ? 7 : 30;
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);

        const transactions = await this.prisma.transaction.findMany({
            where: {
                status: 'COMPLETED',
                createdAt: { gte: startDate }
            },
            orderBy: { createdAt: 'asc' }
        });

        // Group by day
        const dailyStats = new Map<string, { gmv: number, revenue: number }>();

        transactions.forEach(t => {
            const day = t.createdAt.toISOString().split('T')[0];
            const current = dailyStats.get(day) || { gmv: 0, revenue: 0 };
            dailyStats.set(day, {
                gmv: current.gmv + t.amount,
                revenue: current.revenue + t.platformFee
            });
        });

        return Array.from(dailyStats.entries()).map(([date, stats]) => ({ date, ...stats }));
    }

    async getDisputes() {
        return this.prisma.dispute.findMany({
            where: { status: 'OPEN' },
            include: {
                student: { include: { user: { select: { name: true } } } },
                lesson: { include: { instructor: { include: { user: { select: { name: true } } } } } }
            }
        });
    }

    async resolveDispute(disputeId: string, resolution: string) {
        return this.prisma.dispute.update({
            where: { id: disputeId },
            data: {
                status: 'RESOLVED',
                resolution,
            }
        });
    }

    async hideReview(reviewId: string) {
        return this.prisma.review.update({
            where: { id: reviewId },
            data: { hidden: true }
        });
    }
}
