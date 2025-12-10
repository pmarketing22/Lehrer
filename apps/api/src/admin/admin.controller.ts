import { Controller, Get, Patch, Param, UseGuards, Request, ForbiddenException, Body, Query, Post } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('admin')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('admin')
export class AdminController {
    constructor(private adminService: AdminService) { }

    private checkAdmin(user: any) {
        if (user.role !== 'ADMIN') throw new ForbiddenException('Admin only');
    }

    @Get('dashboard')
    @ApiOperation({ summary: 'Get dashboard stats' })
    async getDashboard(@Request() req) {
        this.checkAdmin(req.user);
        return this.adminService.getDashboardStats();
    }

    @Get('instructors/pending')
    @ApiOperation({ summary: 'List pending instructors' })
    async listPending(@Request() req) {
        this.checkAdmin(req.user);
        return this.adminService.listPendingInstructors();
    }

    @Patch('instructors/:id/approve')
    @ApiOperation({ summary: 'Approve instructor' })
    async approveInstructor(@Request() req, @Param('id') id: string) {
        this.checkAdmin(req.user);
        return this.adminService.approveInstructor(id);
    }

    @Get('documents')
    @ApiOperation({ summary: 'List pending documents' })
    async listDocuments(@Request() req) {
        this.checkAdmin(req.user);
        return this.adminService.getPendingDocuments();
    }

    @Patch('documents/:id/verify')
    @ApiOperation({ summary: 'Verify document (Approve/Reject)' })
    async verifyDocument(
        @Request() req,
        @Param('id') id: string,
        @Body() body: { status: 'APPROVED' | 'REJECTED'; reason?: string }
    ) {
        this.checkAdmin(req.user);
        return this.adminService.verifyDocument(id, body.status, body.reason);
    }

    @Get('financials')
    @ApiOperation({ summary: 'Get financial stats (GMV/Revenue)' })
    async getFinancials(@Request() req, @Query('range') range: '7d' | '30d') {
        this.checkAdmin(req.user);
        return this.adminService.getFinancials(range);
    }

    @Get('disputes')
    @ApiOperation({ summary: 'List open disputes' })
    async listDisputes(@Request() req) {
        this.checkAdmin(req.user);
        return this.adminService.getDisputes();
    }

    @Post('disputes/:id/resolve')
    @ApiOperation({ summary: 'Resolve dispute' })
    async resolveDispute(
        @Request() req,
        @Param('id') id: string,
        @Body() body: { resolution: string }
    ) {
        this.checkAdmin(req.user);
        return this.adminService.resolveDispute(id, body.resolution);
    }

    @Patch('reviews/:id/hide')
    @ApiOperation({ summary: 'Hide offensive review' })
    async hideReview(@Request() req, @Param('id') id: string) {
        this.checkAdmin(req.user);
        return this.adminService.hideReview(id);
    }
}
