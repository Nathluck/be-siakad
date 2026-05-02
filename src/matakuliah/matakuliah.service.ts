import { Injectable } from '@nestjs/common';
import { Matakuliah } from './entities/matakuliah.entity';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';

@Injectable()
export class MatakuliahService {
  private data: Matakuliah[] = [];

  create(dto: CreateMatakuliahDto): Matakuliah {
    const newMk = new Matakuliah(
      dto.kode,
      dto.nama,
      dto.sks,
      dto.semester,
      dto.jurusan,
    );
    this.data.push(newMk);
    return newMk;
  }

  findAll(): Matakuliah[] {
    return this.data;
  }

  findOne(kode: string): Matakuliah | undefined {
    return this.data.find((m) => m.kode === kode);
  }

  update(kode: string, dto: UpdateMatakuliahDto): Matakuliah | null {
    const index = this.data.findIndex((m) => m.kode === kode);
    if (index === -1) return null;
    const existing = this.data[index];
    if (dto.kode !== undefined) existing.kode = dto.kode;
    if (dto.nama !== undefined) existing.nama = dto.nama;
    if (dto.sks !== undefined) existing.sks = dto.sks;
    if (dto.semester !== undefined) existing.semester = dto.semester;
    if (dto.jurusan !== undefined) existing.jurusan = dto.jurusan;
    return existing;
  }

  remove(kode: string): Matakuliah | null {
    const index = this.data.findIndex((m) => m.kode === kode);
    if (index === -1) return null;
    const deleted = this.data[index];
    this.data.splice(index, 1);
    return deleted;
  }
}
