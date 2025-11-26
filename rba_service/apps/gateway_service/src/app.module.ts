import { Module } from '@nestjs/common';

import { KafkaModule } from './kafka/kafka.module';
import { SocketModule } from './sockets/socket.module';
import { KafkaConsumer } from './kafka/kafka.consumer';

@Module({
  imports: [KafkaModule, SocketModule],
  providers: [KafkaConsumer],
})
export class AppModule {}
