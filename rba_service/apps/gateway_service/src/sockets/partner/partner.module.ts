import { Module } from '@nestjs/common';
import { PartnerService } from './partner.service';
import { PartnerConsumer } from './partner.consumer';
import { Restaurant } from '@rba_service/restaurant';
import { Order } from '@rba_service/order';
import { User } from '@rba_service/user';
import { SocketGateway } from '../socket.gateway';
@Module({
  providers: [
    PartnerService,
    PartnerConsumer,
    Restaurant,
    Order,
    User,
    SocketGateway,
  ],
})
export class PartnerModule {}
