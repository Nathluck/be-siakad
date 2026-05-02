import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  NotFoundException,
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
    const mk = this.service.findOne(kode);
    if (!mk) {
      throw new NotFoundException(
        `Matakuliah dengan kode ${kode} tidak ditemukan`,
      );
    }
    return mk;
  }

  @Post()
  create(@Body() dto: CreateMatakuliahDto) {
    return this.service.create(dto);
  }

  @Put(':kode')
  update(@Param('kode') kode: string, @Body() dto: UpdateMatakuliahDto) {
    const updated = this.service.update(kode, dto);
    if (!updated) {
      throw new NotFoundException(
        `Matakuliah dengan kode ${kode} tidak ditemukan`,
      );
    }
    return updated;
  }

  @Delete(':kode')
  remove(@Param('kode') kode: string) {
    const deleted = this.service.remove(kode);
    if (!deleted) {
      throw new NotFoundException(
        `Matakuliah dengan kode ${kode} tidak ditemukan`,
      );
    }
    return deleted;
  }
}
