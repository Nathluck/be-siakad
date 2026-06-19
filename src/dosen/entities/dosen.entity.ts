import { Column, Entity, PrimaryColumn } from 'typeorm';

@Entity()
export class Dosen {
  @PrimaryColumn({ length: 20 })
  nidn!: string;

  @Column()
  nama!: string;

  @Column()
  email!: string;

  @Column()
  noHp!: string;

  @Column()
  programStudi!: string;

  getDisplayName(): string {
    return `${this.nama} (${this.nidn})`;
  }
}
