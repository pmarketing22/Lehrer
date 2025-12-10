import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { AsaasProvider } from './asaas.provider';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    providers: [
        PaymentsService,
        AsaasProvider,
        {
            provide: 'PAYMENT_GATEWAY',
            useClass: AsaasProvider,
        }
    ],
    controllers: [PaymentsController],
    exports: [PaymentsService],
})
export class PaymentsModule { }
