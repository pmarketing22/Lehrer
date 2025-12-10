import { Controller, Post, Body, Query } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Public } from '../common/public.decorator';

@ApiTags('payments')
@Controller('payments')
export class PaymentsController {
    constructor(private paymentsService: PaymentsService) { }

    @Post('webhook/simulate')
    @ApiOperation({ summary: 'Simulate Abacate Pay Webhook' })
    async simulateWebhook(
        @Body() body: { eventType: 'payment.succeeded' | 'payment.failed'; externalId: string },
    ) {
        return this.paymentsService.simulateWebhook(body.eventType, body.externalId);
    }

    @Post('webhook')
    @Public()
    @ApiOperation({ summary: 'Asaas Webhook' })
    async asaasWebhook(@Body() body: any) {
        return this.paymentsService.handleAsaasWebhook(body);
    }

    @Post('payout')
    @ApiOperation({ summary: 'Request Payout to Bank Account' })
    async requestPayout(@Query('userId') userId: string, @Body() body: { amount: number, bankAccount: any }) {
        return this.paymentsService.requestPayout(userId, body.amount, body.bankAccount);
    }
}
