import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity()
export class Matakuliah {
  @PrimaryColumn({ length: 10 })
  kode: string;

  @Column()
  nama: string;

  @Column()
  sks: number;

  @Column()
  semester: string;

  @Column()
  jurusan: string;

  getDisplayName(): string {
    return `${this.nama} (${this.kode})`;
  }
}
