import { Injectable } from '@nestjs/common';
import { Mahasiswa } from './entities/mahasiswa.entity';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';

@Injectable()
export class MahasiswaService {
  private data: Mahasiswa[] = [];

  create(dto: CreateMahasiswaDto): Mahasiswa {
    const newMhs = new Mahasiswa(
      dto.nim,
      dto.nama,
      dto.prodi,
      dto.angkatan,
      dto.email,
    );
    this.data.push(newMhs);
    return newMhs;
  }

  findAll(): Mahasiswa[] {
    return this.data;
  }

  findOne(nim: string): Mahasiswa | undefined {
    return this.data.find((m) => m.nim === nim);
  }

  update(nim: string, dto: UpdateMahasiswaDto): Mahasiswa | null {
    const index = this.data.findIndex((m) => m.nim === nim);
    if (index === -1) return null;
    const existing = this.data[index];
    if (dto.nim !== undefined) existing.nim = dto.nim;
    if (dto.nama !== undefined) existing.nama = dto.nama;
    if (dto.prodi !== undefined) existing.prodi = dto.prodi;
    if (dto.angkatan !== undefined) existing.angkatan = dto.angkatan;
    if (dto.email !== undefined) existing.email = dto.email;
    return existing;
  }

  remove(nim: string): Mahasiswa | null {
    const index = this.data.findIndex((m) => m.nim === nim);
    if (index === -1) return null;
    const deleted = this.data[index];
    this.data.splice(index, 1);
    return deleted;
  }
}
