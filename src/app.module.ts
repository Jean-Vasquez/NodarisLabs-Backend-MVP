import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import './polyfills'


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), 
    TypeOrmModule.forRootAsync({
      // 1. Le decimos que espere al ConfigModule
      imports: [ConfigModule], 
      // 2. Inyectamos el servicio de configuración
      inject: [ConfigService],

      useFactory: (configService: ConfigService) => ({
        type: 'mssql',
        host: configService.get<string>('DB_HOST'),
        port: +configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        synchronize: false,
        extra: {
          trustServerCertificate: true
        },
      }),
    }),
  ],
})


export class AppModule {}
