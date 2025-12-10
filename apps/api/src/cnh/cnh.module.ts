import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { CnhController } from './cnh.controller';
import { CnhService } from './cnh.service';
import { CnhVerificationService } from './cnh-verification.service';

@Module({
    imports: [PrismaModule],
    controllers: [CnhController],
    providers: [CnhService, CnhVerificationService],
    exports: [CnhService]
})
export class CnhModule { }
