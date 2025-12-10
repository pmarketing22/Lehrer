import { Injectable, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CnhVerificationService } from './cnh-verification.service';

@Injectable()
export class CnhService {
    private readonly logger = new Logger(CnhService.name);

    constructor(
        private prisma: PrismaService,
        private cnhVerifier: CnhVerificationService
    ) { }

    async verifyAndSave(userId: string, qrPayload: string) {
        // 1. Find Instructor
        const instructor = await this.prisma.instructorProfile.findUnique({
            where: { userId }
        });

        if (!instructor) throw new BadRequestException('Instructor profile not found');

        // 2. Mock Verify
        const cnhData = await this.cnhVerifier.verifyFromQrPayload(qrPayload);

        // 3. Check if CNH is already used by another instructor
        const existing = await this.prisma.instructorCnh.findFirst({
            where: {
                cnhNumber: cnhData.cnhNumber,
                instructorId: { not: instructor.id }
            }
        });

        if (existing) throw new BadRequestException('CNH already registered by another user');

        // 4. Save/Upsert
        const savedCnh = await this.prisma.instructorCnh.upsert({
            where: { instructorId: instructor.id },
            create: {
                instructorId: instructor.id,
                cnhNumber: cnhData.cnhNumber,
                cpf: cnhData.cpf,
                name: cnhData.name,
                category: cnhData.category,
                issueDate: cnhData.issueDate,
                expiryDate: cnhData.expiryDate,
                securityCode: cnhData.securityCode,
                rawPayload: qrPayload,
                verified: true,
                verificationDate: new Date(),
                verificationSource: 'MOCK_QR'
            },
            update: {
                cnhNumber: cnhData.cnhNumber,
                cpf: cnhData.cpf,
                name: cnhData.name,
                category: cnhData.category,
                issueDate: cnhData.issueDate,
                expiryDate: cnhData.expiryDate,
                securityCode: cnhData.securityCode,
                rawPayload: qrPayload,
                verified: true,
                verificationDate: new Date(),
                verificationSource: 'MOCK_QR'
            }
        });

        // 5. Update Instructor Profile verification status?
        // Maybe we wait for Admin approval, or auto-approve if valid?
        // Let's set verified=true on profile if we trust this flow
        // For now, we just save the CNH, admin still might need to verify documents.

        return savedCnh;
    }

    async getMyCnh(userId: string) {
        const instructor = await this.prisma.instructorProfile.findUnique({
            where: { userId }
        });
        if (!instructor) throw new BadRequestException('Instructor not found');

        return this.prisma.instructorCnh.findUnique({
            where: { instructorId: instructor.id }
        });
    }
}
