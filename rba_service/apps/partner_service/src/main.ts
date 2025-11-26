import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
import { ValidationPipe } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
async function bootstrap() {
  dotenv.config();
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.enableCors({
    origin: '*',
    methods: 'GET,POST,PUT,PATCH,DELETE',
    credentials: false,
  });

  await app.listen(process.env.PORT ?? 8003);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: 'partner',
      protoPath: join(
        __dirname,
        '../../../protos/protos/partner_service.proto',
      ),
      url: `0.0.0.0:${process.env.GRPC_PORT ?? 5003}`,
    },
  });
  await app.init();
  await app.startAllMicroservices();
}
bootstrap();
