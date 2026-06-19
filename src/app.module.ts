import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';

import { MahasiswaModule } from './mahasiswa/mahasiswa.module';
import { Mahasiswa } from './mahasiswa/entities/mahasiswa.entity';
import { MatakuliahModule } from './matakuliah/matakuliah.module';
import { Matakuliah } from './matakuliah/entities/matakuliah.entity';

import { DosenModule } from './dosen/dosen.module';
import { Dosen } from './dosen/entities/dosen.entity';
import { EmailModule } from './email/email.module';

import { TasksService } from './tasks.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    ScheduleModule.forRoot(),

    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '3306', 10),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,

      entities: [Mahasiswa, Matakuliah, Dosen],

      synchronize: true,
    }),

    MahasiswaModule,
    MatakuliahModule,
    DosenModule,
    EmailModule,
  ],

  providers: [TasksService],
})
export class AppModule {}
