import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { LessonStatus } from '@prisma/client';

@Injectable()
export class ReviewsService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, data: { lessonId: string; rating: number; comment?: string }) {
        const lesson = await this.prisma.lesson.findUnique({
            where: { id: data.lessonId },
            include: { student: true },
        });

        if (!lesson) throw new BadRequestException('Lesson not found');
        if (lesson.student.userId !== userId) throw new BadRequestException('Not authorized');
        if (lesson.status !== LessonStatus.DONE) throw new BadRequestException('Lesson not finished');

        const review = await this.prisma.review.create({
            data: {
                lessonId: data.lessonId,
                studentId: lesson.studentId,
                instructorId: lesson.instructorId,
                rating: data.rating,
                comment: data.comment,
            },
        });

        // Update instructor rating
        const aggregate = await this.prisma.review.aggregate({
            where: { instructorId: lesson.instructorId },
            _avg: { rating: true },
            _count: { rating: true },
        });

        await this.prisma.instructorProfile.update({
            where: { id: lesson.instructorId },
            data: {
                rating: aggregate._avg.rating || 0,
                reviewCount: aggregate._count.rating || 0,
            },
        });

        return review;
    }
}
