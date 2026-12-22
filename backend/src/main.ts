import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule, ObserveInstrument } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  const configService = app.get(ConfigService);

  app.setGlobalPrefix('api');

  const port = configService.get<number>('APP_PORT', 3000);

  await app.listen(port);
}

await bootstrap();
