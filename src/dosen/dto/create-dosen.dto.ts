import { IsEmail, IsString, Length, MinLength } from 'class-validator';

export class CreateDosenDto {
  @IsString({ message: 'NIDN harus berupa teks' })
  @Length(8, 20, {
    message: 'NIDN minimal 8 karakter',
  })
  nidn: string;

  @IsString({ message: 'Nama wajib diisi' })
  nama: string;

  @IsEmail({}, { message: 'Format email tidak valid' })
  email: string;

  @IsString({ message: 'Nomor HP harus berupa teks' })
  @MinLength(10, {
    message: 'Nomor HP minimal 10 digit',
  })
  noHp: string;

  @IsString({ message: 'Program studi wajib diisi' })
  programStudi: string;
}
