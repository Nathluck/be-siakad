/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsString, IsNumber, IsNotEmpty, Length } from 'class-validator';

export class CreateMatakuliahDto {
  @IsString({ message: 'Kode matakuliah harus berupa teks' })
  @IsNotEmpty({ message: 'Kode matakuliah tidak boleh kosong' })
  @Length(2, 10, {
    message: 'Kode matakuliah harus terdiri dari 2 hingga 10 karakter',
  })
  kode!: string;

  @IsString({ message: 'Nama matakuliah harus berupa teks' })
  @IsNotEmpty({ message: 'Nama matakuliah tidak boleh kosong' })
  nama!: string;

  @IsNumber({}, { message: 'SKS harus berupa angka' })
  sks!: number;

  @IsString({ message: 'Semester harus berupa teks' })
  @IsNotEmpty({ message: 'Semester tidak boleh kosong' })
  semester!: string;

  @IsString({ message: 'Nama jurusan harus berupa teks' })
  @IsNotEmpty({ message: 'Nama jurusan tidak boleh kosong' })
  jurusan!: string;
}
