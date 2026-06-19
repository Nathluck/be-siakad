import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { MatakuliahService } from './matakuliah.service';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';

@Controller('matakuliah')
export class MatakuliahController {
  constructor(private readonly service: MatakuliahService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':kode')
  findOne(@Param('kode') kode: string) {
    return this.service.findOne(kode);
  }

  @Post()
  create(@Body() dto: CreateMatakuliahDto) {
    return this.service.create(dto);
  }

  @Put(':kode')
  update(@Param('kode') kode: string, @Body() dto: UpdateMatakuliahDto) {
    return this.service.update(kode, dto);
  }

  @Delete(':kode')
  remove(@Param('kode') kode: string) {
    return this.service.remove(kode);
  }
}
