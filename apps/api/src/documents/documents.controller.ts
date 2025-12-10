import { Controller, Post, UseInterceptors, UploadedFile, Body, UseGuards, Request, ParseEnumPipe } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { DocumentsService } from './documents.service';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';
import { DocumentType } from '@prisma/client';

@ApiTags('documents')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller('documents')
export class DocumentsController {
    constructor(private documentsService: DocumentsService) { }

    @Post('upload')
    @ApiOperation({ summary: 'Upload instructor document (CNH, CRLV)' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: {
                    type: 'string',
                    format: 'binary',
                },
                type: {
                    type: 'string',
                    enum: Object.values(DocumentType),
                },
            },
        },
    })
    @UseInterceptors(FileInterceptor('file'))
    uploadFile(
        @Request() req,
        @UploadedFile() file: Express.Multer.File,
        @Body('type', new ParseEnumPipe(DocumentType)) type: DocumentType
    ) {
        return this.documentsService.uploadDocument(req.user.userId, file, type);
    }
}
