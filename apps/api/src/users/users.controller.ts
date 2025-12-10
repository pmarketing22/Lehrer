import { Controller, Get, Delete, Request, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('users')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('users')
export class UsersController {
    constructor(private usersService: UsersService) { }

    @Get('me')
    @ApiOperation({ summary: 'Get current user profile' })
    getProfile(@Request() req) {
        return this.usersService.findById(req.user.userId);
    }

    @Delete('me')
    @ApiOperation({ summary: 'Delete my account (LGPD)' })
    deleteMe(@Request() req) {
        return this.usersService.softDelete(req.user.userId);
    }
}
