import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { DocumentType, DocumentStatus } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class DocumentsService {
    constructor(private prisma: PrismaService) { }

    async uploadDocument(userId: string, file: Express.Multer.File, type: DocumentType) {
        const instructor = await this.prisma.instructorProfile.findUnique({
            where: { userId },
        });

        if (!instructor) {
            throw new BadRequestException('User is not an instructor');
        }

        // Ensure uploads directory exists
        const uploadDir = path.join(process.cwd(), 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const filename = `${instructor.id}-${type}-${Date.now()}${path.extname(file.originalname)}`;
        const filepath = path.join(uploadDir, filename);

        fs.writeFileSync(filepath, file.buffer);

        // Create or update document record
        // We might want to keep history, but for now let's just create a new one
        return this.prisma.document.create({
            data: {
                instructorId: instructor.id,
                type,
                url: `/uploads/${filename}`, // Public URL (needs static assets config)
                status: DocumentStatus.PENDING,
            },
        });
    }
}
