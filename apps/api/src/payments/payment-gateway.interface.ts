export interface ChargeResponse {
    id: string;
    status: string;
    qrCode?: string;
    paymentUrl?: string;
}

export interface PaymentGateway {
    createPixCharge(lessonId: string, amount: number, split?: { walletId: string; fixedValue?: number; percentualValue?: number }): Promise<ChargeResponse>;
    createCardCharge(lessonId: string, amount: number, installments: number, split?: { walletId: string; fixedValue?: number; percentualValue?: number }): Promise<ChargeResponse>;
    calculateSplit(amount: number, platformFeePct: number): { platformFee: number; instructorAmount: number };

    // Wallet Methods
    createWallet(userData: any): Promise<string>;
    getWalletBalance(walletId: string): Promise<number>;
    transferToBank(walletId: string, amount: number, bankAccount: any): Promise<any>;
}
