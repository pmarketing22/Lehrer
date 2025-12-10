import { Injectable } from '@nestjs/common';
import { PaymentGateway, ChargeResponse } from './payment-gateway.interface';

@Injectable()
export class AbacatePayMock implements PaymentGateway {
    async createPixCharge(lessonId: string, amount: number): Promise<ChargeResponse> {
        return {
            id: `pix_${Math.random().toString(36).substring(7)}`,
            status: 'PENDING',
            qrCode: '00020126580014BR.GOV.BCB.PIX0136123e4567-e89b-12d3-a456-426614174000520400005303986540510.005802BR5913Fulano de Tal6008BRASILIA62070503***6304E2CA',
        };
    }

    async createCardCharge(lessonId: string, amount: number, installments: number): Promise<ChargeResponse> {
        return {
            id: `card_${Math.random().toString(36).substring(7)}`,
            status: 'PENDING',
            paymentUrl: `https://mock.abacatepay.com/pay/${lessonId}`,
        };
    }

    calculateSplit(amount: number, platformFeePct: number) {
        const platformFee = amount * (platformFeePct / 100);
        return { platformFee, instructorAmount: amount - platformFee };
    }

    async createWallet(userData: any): Promise<string> {
        return 'wallet_mock_abacate';
    }

    async getWalletBalance(walletId: string): Promise<number> {
        return 1000;
    }

    async transferToBank(walletId: string, amount: number, bankAccount: any): Promise<any> {
        return { success: true, id: 'mock_transfer' };
    }
}
