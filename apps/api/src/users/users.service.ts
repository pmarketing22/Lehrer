import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User, Prisma } from '@prisma/client';
import { EncryptionService } from '../common/encryption.service';

@Injectable()
export class UsersService {
    constructor(
        private prisma: PrismaService,
        private encryption: EncryptionService
    ) { }

    async findOne(email: string): Promise<User | null> {
        return this.prisma.user.findUnique({ where: { email } });
    }

    async findById(id: string): Promise<User | null> {
        return this.prisma.user.findUnique({ where: { id } });
    }

    async create(data: Prisma.UserCreateInput): Promise<User> {
        // Deep clone to avoid mutating original
        const encryptedData = JSON.parse(JSON.stringify(data));

        if (encryptedData.instructorProfile?.create) {
            if (encryptedData.instructorProfile.create.cpf) {
                encryptedData.instructorProfile.create.cpf = this.encryption.encrypt(encryptedData.instructorProfile.create.cpf);
            }
            if (encryptedData.instructorProfile.create.phone) {
                encryptedData.instructorProfile.create.phone = this.encryption.encrypt(encryptedData.instructorProfile.create.phone);
            }
        }

        if (encryptedData.studentProfile?.create) {
            if (encryptedData.studentProfile.create.cpf) {
                encryptedData.studentProfile.create.cpf = this.encryption.encrypt(encryptedData.studentProfile.create.cpf);
            }
            if (encryptedData.studentProfile.create.phone) {
                encryptedData.studentProfile.create.phone = this.encryption.encrypt(encryptedData.studentProfile.create.phone);
            }
        }

        return this.prisma.user.create({ data: encryptedData });
    }

    async softDelete(userId: string) {
        // Anonymize data
        const anonymizedEmail = `deleted_${userId}_${Date.now()}@lehrer.com`;
        const anonymizedName = 'Usuário Excluído';

        return this.prisma.user.update({
            where: { id: userId },
            data: {
                email: anonymizedEmail,
                name: anonymizedName,
                auth0Id: `deleted_${userId}`, // Prevent login
                deletedAt: new Date(),
                // Also anonymize profiles if needed
            },
        });
    }
}
