import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const PORT = process.env.PORT ?? 8005;
  const GRPC_PORT = process.env.GRPC_PORT ?? 5005;
  app.listen(PORT);
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: 'payment',
      protoPath: join(
        __dirname,
        '../../../protos/protos/payment_service.proto',
      ),
      url: `0.0.0.0:${GRPC_PORT}`,
    },
  });
  await app.init();
  await app.startAllMicroservices();
}
bootstrap();
