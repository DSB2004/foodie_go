import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  const PORT = configService.get<number>('PORT') || 8004;
  const GRPC_PORT = configService.get<number>('GRPC_PORT') || 5004;

  await app.listen(PORT);
  console.log(`HTTP Server is running on: ${await app.getUrl()}`);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: 'worker',
      protoPath: join(__dirname, '../../../protos/protos/worker_service.proto'),
      url: `0.0.0.0:${GRPC_PORT}`,
    },
  });

  await app.startAllMicroservices();
  console.log(`gRPC Microservice is running on: ${GRPC_PORT}`);
}

bootstrap();
