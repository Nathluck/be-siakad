/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  IsString,
  IsEmail,
  IsNumber,
  IsNotEmpty,
  Length,
} from 'class-validator';

export class CreateMahasiswaDto {
  @IsString({ message: 'NIM harus berupa teks' })
  @IsNotEmpty({ message: 'NIM tidak boleh kosong' })
  @Length(8, 10, { message: 'NIM harus terdiri dari 8 hingga 10 karakter' })
  nim!: string;

  @IsString({ message: 'Nama harus berupa teks' })
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  nama!: string;

  @IsString({ message: 'Program studi harus berupa teks' })
  @IsNotEmpty({ message: 'Program studi tidak boleh kosong' })
  prodi!: string;

  @IsNumber({}, { message: 'Angkatan harus berupa angka' })
  angkatan!: number;

  @IsEmail({}, { message: 'Format email tidak valid' })
  email!: string;
}
