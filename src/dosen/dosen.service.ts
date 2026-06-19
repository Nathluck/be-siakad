import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { CreateDosenDto } from './dto/create-dosen.dto';
import { UpdateDosenDto } from './dto/update-dosen.dto';
import { Dosen } from './entities/dosen.entity';

@Injectable()
export class DosenService {
  constructor(
    @InjectRepository(Dosen)
    private readonly repo: Repository<Dosen>,
  ) {}

  async create(dto: CreateDosenDto): Promise<Dosen> {
    const newDosen = this.repo.create(dto);
    return this.repo.save(newDosen);
  }

  async findAll(search?: string): Promise<Dosen[]> {
    if (search) {
      return this.repo.find({
        where: [{ nama: Like(`%${search}%`) }, { nidn: search }],
      });
    }
    return this.repo.find();
  }

  async findOne(nidn: string): Promise<Dosen> {
    const data = await this.repo.findOneBy({ nidn });
    if (!data) {
      throw new NotFoundException(`Dosen dengan NIDN ${nidn} tidak ditemukan`);
    }
    return data;
  }

  async update(nidn: string, dto: UpdateDosenDto): Promise<Dosen> {
    const existing = await this.findOne(nidn);
    const updated = this.repo.merge(existing, dto);
    return this.repo.save(updated);
  }

  async remove(nidn: string): Promise<void> {
    const existing = await this.findOne(nidn);
    await this.repo.remove(existing);
  }
}
