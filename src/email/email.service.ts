import { Injectable } from '@nestjs/common';

@Injectable()
export class EmailService {
  async sendConfirmationEmail(email: string): Promise<void> {
    console.log(`Mengirim email ke ${email}`);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    console.log(`Email berhasil dikirim ke ${email}`);
  }

  async sendRegistrationEmail(email: string, nama: string): Promise<void> {
    console.log(`Mengirim email ke ${email} untuk ${nama}...`);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    console.log(`Email ke ${email} berhasil dikirim: Selamat datang, ${nama}!`);
  }
}
