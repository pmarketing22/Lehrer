import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { VehicleType } from '@prisma/client';

@Injectable()
export class SearchService {
    constructor(private prisma: PrismaService) { }

    async searchInstructors(query: {
        uf?: string;
        city?: string;
        neighborhood?: string;
        vehicleType?: VehicleType;
        gender?: string;
        vehicleOwn?: boolean;
    }) {
        const { uf, city, neighborhood, vehicleType, gender, vehicleOwn } = query;

        return this.prisma.instructorProfile.findMany({
            where: {
                verified: true,
                ...(gender && { gender }),
                ...(vehicleOwn !== undefined && { vehicleOwn }),
                ...(vehicleType && { vehicleType: { has: vehicleType } }),
                serviceAreas: {
                    some: {
                        ...(uf && { uf }),
                        ...(city && { city: { contains: city, mode: 'insensitive' } }),
                        ...(neighborhood && { neighborhood: { contains: neighborhood, mode: 'insensitive' } }),
                    },
                },
            },
            include: {
                user: {
                    select: { name: true, email: true },
                },
                serviceAreas: true,
                reviews: {
                    select: { rating: true },
                },
            },
        });
    }
}
