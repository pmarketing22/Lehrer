import { Injectable, BadRequestException } from '@nestjs/common';

export interface VerifiedCnhData {
    cnhNumber: string;
    cpf: string;
    name: string;
    birthDate: Date;
    category: string;
    issueDate: Date;
    expiryDate: Date;
    securityCode?: string;
}

export interface ICnhVerifier {
    verifyFromQrPayload(payload: string): Promise<VerifiedCnhData>;
}

@Injectable()
export class CnhVerificationService implements ICnhVerifier {
    async verifyFromQrPayload(payload: string): Promise<VerifiedCnhData> {
        // Mock Implementation
        // Expected Payload Format (Pipe separated):
        // "CNH|12345678900|JOAO DA SILVA|1990-01-01|AB|2023-01-01|2028-01-01|SP|123456789"

        // OR simple JSON for easier testing via Postman
        try {
            if (payload.startsWith('{')) {
                const data = JSON.parse(payload);
                return this.validateData({
                    cnhNumber: data.cnhNumber,
                    cpf: data.cpf,
                    name: data.name,
                    birthDate: new Date(data.birthDate),
                    category: data.category,
                    issueDate: new Date(data.issueDate),
                    expiryDate: new Date(data.expiryDate || '2030-01-01'),
                    securityCode: data.securityCode
                });
            }

            const parts = payload.split('|');
            if (parts.length < 5) throw new Error('Invalid QR Format');

            // TODO: Implement proper Vio/LADV decoding if using real standard (which is Base45/CBOR usually)
            // For MVP we stick to this simple mock protocol
            return this.validateData({
                cnhNumber: parts[1],
                name: parts[2],
                birthDate: new Date(parts[3]),
                category: parts[4],
                issueDate: new Date(parts[5]),
                expiryDate: new Date(parts[6]),
                cpf: parts[7] || '00000000000',
                securityCode: parts[8]
            });

        } catch (e) {
            throw new BadRequestException('Invalid QR Code Payload: ' + e.message);
        }
    }

    private validateData(data: VerifiedCnhData): VerifiedCnhData {
        const now = new Date();

        if (data.expiryDate < now) {
            throw new BadRequestException('CNH Expired');
        }

        const validCategories = ['A', 'B', 'AB', 'AC', 'AD', 'AE'];
        if (!validCategories.includes(data.category)) {
            throw new BadRequestException(`Invalid Category: ${data.category}. Accepted: A, B, AB...`);
        }

        return data;
    }
}
