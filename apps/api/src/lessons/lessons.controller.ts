import { Controller, Post, Body, Get, Param, Patch, UseGuards, Request } from '@nestjs/common';
import { LessonsService } from './lessons.service';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { LessonStatus, VehicleType } from '@prisma/client';

@ApiTags('lessons')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('lessons')
export class LessonsController {
    constructor(private lessonsService: LessonsService) { }

    @Post()
    @ApiOperation({ summary: 'Request a lesson' })
    create(@Request() req, @Body() body: { instructorId: string; scheduledAt: string; category: VehicleType }) {
        return this.lessonsService.create(req.user.userId, { ...body, scheduledAt: new Date(body.scheduledAt) });
    }

    @Get()
    @ApiOperation({ summary: 'List my lessons' })
    findAll(@Request() req) {
        return this.lessonsService.findAll(req.user.userId, req.user.role);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.lessonsService.findOne(id);
    }

    @Patch(':id/status')
    @ApiOperation({ summary: 'Update lesson status (Accept/Decline)' })
    async updateStatus(
        @Request() req,
        @Param('id') id: string,
        @Body() body: { status: 'ACCEPTED' | 'DECLINED' }
    ) {
        return this.lessonsService.updateStatus(id, body.status as any, req.user.userId);
    }

    @Patch(':id/cancel')
    @ApiOperation({ summary: 'Cancel lesson (with 24h rule)' })
    async cancel(
        @Request() req,
        @Param('id') id: string,
        @Body() body: { reason: string }
    ) {
        return this.lessonsService.cancelLesson(id, req.user.userId, body.reason);
    }

    @Post(':id/pay')
    @ApiOperation({ summary: 'Pay for a lesson' })
    pay(
        @Param('id') id: string,
        @Body() body: { method: 'PIX' | 'CREDIT_CARD'; installments?: number }
    ) {
        return this.lessonsService.pay(id, body.method, body.installments);
    }

    @Post(':id/start')
    @ApiOperation({ summary: 'Start a lesson (Instructor only)' })
    startLesson(
        @Param('id') id: string,
        @Body() body: { lat: number; lng: number }
    ) {
        return this.lessonsService.startLesson(id, body.lat, body.lng);
    }

    @Post(':id/finish')
    @ApiOperation({ summary: 'Finish a lesson' })
    finishLesson(
        @Param('id') id: string,
        @Body() body: { lat: number; lng: number }
    ) {
        return this.lessonsService.finishLesson(id, body.lat, body.lng);
    }
}
