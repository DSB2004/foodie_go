import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
    }),
  );

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: 'restaurant',
      protoPath: join(
        __dirname,
        '../../../protos/protos/restaurant_service.proto',
      ),
      url: `0.0.0.0:${process.env.GRPC_PORT}`,
    },
  });

  await app.startAllMicroservices();
  console.log(`gRPC Microservice is running on: ${process.env.GRPC_PORT}`);
  console.log(`gRPC microservice running on ${process.env.GRPC_PORT ?? 5002}`);

  // Now start HTTP server
  await app.listen(process.env.PORT ?? 8002);
  console.log(`HTTP server running on ${process.env.PORT ?? 8002}`);
}
bootstrap();
