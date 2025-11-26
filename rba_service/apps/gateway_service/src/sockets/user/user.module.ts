import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserConsumer } from './user.consumer';
import { Order } from '@rba_service/order';
import { UserController } from './user.controller';
import { SocketGateway } from '../socket.gateway';
import { Partner } from '@rba_service/partner';
@Module({
  controllers: [UserController],
  providers: [Order, SocketGateway, Partner, UserService, UserConsumer],
})
export class UserModule {}
