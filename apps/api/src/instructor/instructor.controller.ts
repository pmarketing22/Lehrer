import { Controller, Get, Put, Body, UseGuards, Request, Param, Query } from '@nestjs/common';
import { InstructorService } from './instructor.service';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { Public } from '../common/public.decorator'; // Assuming this exists or I need to create it

@ApiTags('instructor')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('instructor')
export class InstructorController {
    constructor(private instructorService: InstructorService) { }

    @Get('availability')
    @ApiOperation({ summary: 'Get my availability slots' })
    getAvailability(@Request() req) {
        return this.instructorService.getAvailability(req.user.userId);
    }

    @Get(':instructorId/public-availability')
    @Public() // Need to create/import Public decorator or allow in AuthGuard
    @ApiOperation({ summary: 'Get instructor availability (Public)' })
    getPublicAvailability(@Param('instructorId') instructorId: string) {
        // We need to find userId from instructorId or just query by instructorId
        return this.instructorService.getAvailabilityByInstructorId(instructorId);
    }

    @Get('search')
    @Public()
    @ApiOperation({ summary: 'Search instructors by name or location' })
    search(@Query('q') query: string) {
        return this.instructorService.searchInstructors(query || '');
    }

    @Put('availability')
    @ApiOperation({ summary: 'Update my availability slots' })
    updateAvailability(
        @Request() req,
        @Body() body: { slots: { dayOfWeek: number; startTime: string; endTime: string }[] }
    ) {
        return this.instructorService.updateAvailability(req.user.userId, body.slots);
    }
}
