import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Matakuliah } from './entities/matakuliah.entity';
import { CreateMatakuliahDto } from './dto/create-matakuliah.dto';
import { UpdateMatakuliahDto } from './dto/update-matakuliah.dto';

@Injectable()
export class MatakuliahService {
  constructor(
    @InjectRepository(Matakuliah)
    private readonly repo: Repository<Matakuliah>,
  ) {}

  findAll(): Promise<Matakuliah[]> {
    return this.repo.find();
  }

  async findOne(kode: string): Promise<Matakuliah> {
    const data = await this.repo.findOneBy({ kode });
    if (!data) {
      throw new NotFoundException(
        `Matakuliah dengan kode ${kode} tidak ditemukan`,
      );
    }
    return data;
  }

  async create(dto: CreateMatakuliahDto): Promise<Matakuliah> {
    const mk = this.repo.create(dto);
    return this.repo.save(mk);
  }

  async update(kode: string, dto: UpdateMatakuliahDto): Promise<Matakuliah> {
    const existing = await this.repo.findOneBy({ kode });
    if (!existing) {
      throw new NotFoundException(
        `Matakuliah dengan kode ${kode} tidak ditemukan`,
      );
    }
    const updated = this.repo.merge(existing, dto);
    return this.repo.save(updated);
  }

  async remove(kode: string): Promise<void> {
    const existing = await this.repo.findOneBy({ kode });
    if (!existing) {
      throw new NotFoundException(
        `Matakuliah dengan kode ${kode} tidak ditemukan`,
      );
    }
    await this.repo.delete({ kode });
  }
}
