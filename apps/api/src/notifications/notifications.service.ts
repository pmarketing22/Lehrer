import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class NotificationsService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, title: string, message: string) {
        // 1. Save to DB
        const notification = await this.prisma.notification.create({
            data: {
                userId,
                title,
                message,
            },
        });

        // 2. Send Email (Placeholder)
        // In production, we would call SendGrid/Resend here
        // this.sendEmail(user.email, title, message);

        return notification;
    }

    async findAll(userId: string) {
        return this.prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async markAsRead(id: string, userId: string) {
        // Ensure user owns the notification
        const notification = await this.prisma.notification.findFirst({
            where: { id, userId },
        });

        if (!notification) {
            throw new Error('Notification not found');
        }

        return this.prisma.notification.update({
            where: { id },
            data: { read: true },
        });
    }

    async sendEmail(to: string, subject: string, body: string) {
        console.log(`[EMAIL MOCK] To: ${to}, Subject: ${subject}, Body: ${body}`);
        // Integration with Resend/SendGrid goes here
    }
}
