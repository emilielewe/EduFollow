import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { PlanningModule } from './planning';

async function start() {
  const app = await NestFactory.create(PlanningModule);
  app.enableCors({ origin: 'http://localhost:3000' });
  app.enableShutdownHooks();
  await app.listen(3001);
}
void start();
