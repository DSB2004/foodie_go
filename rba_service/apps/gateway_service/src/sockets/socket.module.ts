import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { RestaurantModule } from './restaurant/restaurant.module';
import { SocketGateway } from './socket.gateway';
import { PartnerModule } from './partner/partner.module';
@Module({
  imports: [UserModule, RestaurantModule, PartnerModule],
  providers: [SocketGateway],
  exports: [SocketGateway],
})
export class SocketModule {}
