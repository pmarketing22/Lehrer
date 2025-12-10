import { Controller, Get, Query } from '@nestjs/common';
import { SearchService } from './search.service';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { VehicleType } from '@prisma/client';

@ApiTags('search')
@Controller('search')
export class SearchController {
    constructor(private searchService: SearchService) { }

    @Get('instructors')
    @ApiOperation({ summary: 'Search instructors' })
    @ApiQuery({ name: 'uf', required: false })
    @ApiQuery({ name: 'city', required: false })
    @ApiQuery({ name: 'neighborhood', required: false })
    @ApiQuery({ name: 'vehicleType', enum: VehicleType, required: false })
    @ApiQuery({ name: 'gender', required: false })
    @ApiQuery({ name: 'vehicleOwn', type: Boolean, required: false })
    async search(
        @Query('uf') uf?: string,
        @Query('city') city?: string,
        @Query('neighborhood') neighborhood?: string,
        @Query('vehicleType') vehicleType?: VehicleType,
        @Query('gender') gender?: string,
        @Query('vehicleOwn') vehicleOwn?: string, // Query params come as strings usually
    ) {
        return this.searchService.searchInstructors({
            uf,
            city,
            neighborhood,
            vehicleType,
            gender,
            vehicleOwn: vehicleOwn === 'true' ? true : vehicleOwn === 'false' ? false : undefined,
        });
    }
}
