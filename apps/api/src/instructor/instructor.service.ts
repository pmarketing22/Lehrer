import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InstructorService {
    constructor(private prisma: PrismaService) { }

    async getAvailability(userId: string) {
        const instructor = await this.prisma.instructorProfile.findUnique({
            where: { userId },
            include: { availability: true },
        });

        if (!instructor) throw new NotFoundException('Instructor profile not found');

        return instructor.availability;
    }

    async getAvailabilityByInstructorId(instructorId: string) {
        const instructor = await this.prisma.instructorProfile.findUnique({
            where: { id: instructorId },
            include: { availability: true },
        });

        if (!instructor) throw new NotFoundException('Instructor profile not found');

        return instructor.availability;
    }

    async updateAvailability(userId: string, slots: { dayOfWeek: number; startTime: string; endTime: string }[]) {
        const instructor = await this.prisma.instructorProfile.findUnique({
            where: { userId },
        });

        if (!instructor) throw new NotFoundException('Instructor profile not found');

        // Transaction to replace all slots
        await this.prisma.$transaction([
            this.prisma.availabilitySlot.deleteMany({
                where: { instructorId: instructor.id },
            }),
            this.prisma.availabilitySlot.createMany({
                data: slots.map(slot => ({
                    instructorId: instructor.id,
                    dayOfWeek: slot.dayOfWeek,
                    startTime: slot.startTime,
                    endTime: slot.endTime,
                })),
            }),
        ]);

        return this.getAvailability(userId);
    }

    async searchInstructors(query: string) {
        const whereClause: any = {
            OR: [
                { user: { name: { contains: query, mode: 'insensitive' } } },
                { serviceAreas: { some: { city: { contains: query, mode: 'insensitive' } } } },
                { serviceAreas: { some: { neighborhood: { contains: query, mode: 'insensitive' } } } },
            ],
        };

        return this.prisma.instructorProfile.findMany({
            where: whereClause,
            include: {
                user: { select: { name: true, email: true } },
                serviceAreas: true,
                reviews: { select: { rating: true } },
                availability: true,
            },
        });
    }
}
