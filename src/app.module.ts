import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmpresaModule } from './empresa/empresa.module';
import './polyfills'
import { typeOrmConfigOptions } from './data-source';


@Module({
  imports: [
    EmpresaModule,
    ConfigModule.forRoot({ isGlobal: true }), 
      TypeOrmModule.forRootAsync({
        // 1. Le decimos que espere al ConfigModule
        imports: [ConfigModule], 
        // 2. Inyectamos el servicio de configuración
        inject: [ConfigService],

        useFactory: (configService: ConfigService) => ({
          ...typeOrmConfigOptions
        //  , host: ConfigService.get<string>('DB_HOST') - para sobreescribir algún valor de la config inicial en data-source
        })
      })
    , 
  ],
})


export class AppModule {}
