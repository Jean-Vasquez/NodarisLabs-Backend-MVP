import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as crypto from 'crypto';

if (typeof global.crypto === 'undefined') {
  (global as any).crypto = crypto;
}
async function bootstrap() {
 
  const app = await NestFactory.create
  (AppModule);
  console.log('Intentando levantar servidor...'); 
  await app.listen(3000);
}
bootstrap();
