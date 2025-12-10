import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { CnhService } from './cnh.service';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('cnh')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('instructors/me/cnh')
export class CnhController {
    constructor(private cnhService: CnhService) { }

    @Post('verify-qr')
    @ApiOperation({ summary: 'Verify CNH via QR Code Payload' })
    async verifyQr(@Request() req, @Body() body: { qrPayload: string }) {
        return this.cnhService.verifyAndSave(req.user.userId, body.qrPayload);
    }

    @Get()
    @ApiOperation({ summary: 'Get my CNH details' })
    async getMyCnh(@Request() req) {
        return this.cnhService.getMyCnh(req.user.userId);
    }
}
