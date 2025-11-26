// restaurant.module.ts
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { RestaurantService } from './restaurant.service';
import { RestaurantController } from './restaurant.controller';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'RESTAURANT_SERVICE',
        transport: Transport.GRPC,
        options: {
          url: 'localhost:5003',
          package: 'restaurant',
          protoPath: join(
            __dirname,
            // Adjust relative path: from `dist/apps/user_service/src/api/restaurant/restaurant.module.js`
            // to `../../../protos/protos/restaurant_service.proto` in `dist`
            // So in `src`: ../../../../protos/protos/...
            '../../../../../protos/protos/restaurant_service.proto',
          ),
        },
      },
    ]),
  ],
  providers: [RestaurantService],
  controllers: [RestaurantController],
  exports: [RestaurantService], // optional, if other modules need it
})
export class RestaurantModule {}
