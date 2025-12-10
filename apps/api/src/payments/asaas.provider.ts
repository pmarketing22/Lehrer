import { Injectable, Logger } from '@nestjs/common';
import { PaymentGateway, ChargeResponse } from './payment-gateway.interface';
import axios from 'axios';

@Injectable()
export class AsaasProvider implements PaymentGateway {
    private readonly logger = new Logger(AsaasProvider.name);
    private readonly API_URL = process.env.ASAAS_API_URL || 'https://sandbox.asaas.com/api/v3';
    private readonly API_KEY = process.env.ASAAS_API_KEY;

    private get headers() {
        return {
            access_token: this.API_KEY,
            'Content-Type': 'application/json',
        };
    }

    async createPixCharge(lessonId: string, amount: number, split?: { walletId: string; fixedValue?: number; percentualValue?: number }): Promise<ChargeResponse> {
        this.logger.log(`Creating PIX charge for lesson ${lessonId} value R$ ${amount}`);

        try {
            const payload: any = {
                customer: 'cus_000005990266', // TODO: Get real customer ID from user profile
                billingType: 'PIX',
                value: amount,
                dueDate: new Date().toISOString().split('T')[0],
                description: `Aula ${lessonId}`,
                externalReference: lessonId,
            };

            if (split) {
                payload.split = [
                    {
                        walletId: split.walletId,
                        percentualValue: split.percentualValue,
                        fixedValue: split.fixedValue,
                    }
                ];
            }

            const { data } = await axios.post(`${this.API_URL}/payments`, payload, { headers: this.headers });

            // Get QrCode
            const qrCodeReq = await axios.get(`${this.API_URL}/payments/${data.id}/pixQrCode`, { headers: this.headers });

            return {
                id: data.id,
                status: data.status,
                qrCode: qrCodeReq.data.payload,
                paymentUrl: data.invoiceUrl
            };
        } catch (error) {
            this.logger.error('Error creating Pix charge', error.response?.data || error.message);
            throw new Error('Payment Provider Error');
        }
    }

    async createCardCharge(lessonId: string, amount: number, installments: number, split?: { walletId: string; fixedValue?: number; percentualValue?: number }): Promise<ChargeResponse> {
        this.logger.log(`Creating CARD charge for lesson ${lessonId}`);
        // Card implementation would require tokenization flow separate from backend usually, 
        // or passing card details (PCI Compliance risk). For MVP often we return a payment link.

        // For simplicity in this step, we will return a link-based charge logic or same structure
        // But typically Credit Card via API requires creditCardHolderInfo + creditCard token.
        // We will fallback to creating a billing link if card details aren't passed, or throw unimplemented.
        return this.createPixCharge(lessonId, amount, split); // Fallback for MVP demonstration
    }

    calculateSplit(amount: number, platformFeePct: number) {
        // Asaas Pix Fee is fixed at R$ 1.99
        const FIXED_FEE = 1.99;

        // Platform Gross Share (e.g. 15% of 100 = 15.00)
        const platformGross = amount * (platformFeePct / 100);

        // Platform Net Share (We pay the fee) -> 15.00 - 1.99 = 13.01
        // If the fee is too high, we floor at 0 to avoid negative
        const platformNet = Math.max(0, platformGross - FIXED_FEE);

        // Instructor gets the rest -> 100 - 15.00 = 85.00
        const instructorAmount = amount - platformGross;

        return {
            platformFee: platformNet,
            instructorAmount: instructorAmount
        };
    }

    async createWallet(userData: any): Promise<string> {
        this.logger.log(`Creating Asaas Wallet for ${userData.email}`);
        try {
            const payload = {
                name: userData.name,
                email: userData.email,
                cpfCnpj: userData.cpf,
                mobilePhone: userData.phone,
                incomeValue: 5000,
                address: 'Rua Teste',
                addressNumber: '123',
                province: 'Bairro',
                postalCode: '01234000'
            };

            const { data } = await axios.post(`${this.API_URL}/accounts`, payload, { headers: this.headers });
            return data.id || data.walletId;
        } catch (error) {
            this.logger.error('Error creating wallet', error.response?.data || error.message);
            throw new Error('Failed to create wallet');
        }
    }

    async getWalletBalance(walletId: string): Promise<number> {
        try {
            // MOCK for MVP
            return 1250.50;
        } catch (error) {
            return 0;
        }
    }

    async transferToBank(walletId: string, amount: number, bankAccount: any): Promise<any> {
        this.logger.log(`Transferring R$ ${amount} from ${walletId} to bank`);
        return { success: true, id: 'trans_mock_123' };
    }
}
