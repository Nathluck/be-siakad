import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';

import { DosenService } from './dosen.service';
import { CreateDosenDto } from './dto/create-dosen.dto';
import { UpdateDosenDto } from './dto/update-dosen.dto';

@Controller('dosen')
export class DosenController {
  constructor(private readonly dosenService: DosenService) {}

  @Post()
  create(@Body() dto: CreateDosenDto) {
    return this.dosenService.create(dto);
  }

  @Get()
  findAll(@Query('search') search?: string) {
    return this.dosenService.findAll(search);
  }

  @Get(':nidn')
  findOne(@Param('nidn') nidn: string) {
    return this.dosenService.findOne(nidn);
  }

  @Put(':nidn')
  update(@Param('nidn') nidn: string, @Body() dto: UpdateDosenDto) {
    return this.dosenService.update(nidn, dto);
  }

  @Delete(':nidn')
  remove(@Param('nidn') nidn: string) {
    return this.dosenService.remove(nidn);
  }
}
