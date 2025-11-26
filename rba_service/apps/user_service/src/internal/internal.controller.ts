import { GrpcMethod } from '@nestjs/microservices';
import { InternalService } from './internal.service';
import { UserRequest } from '@rba_service/protos';
import { Controller } from '@nestjs/common';
@Controller()
export class InternalController {
  constructor(private readonly service: InternalService) {}

  @GrpcMethod('UserService', 'GetUser')
  async handleUserDetails({ id, addressId }: UserRequest) {
    return await this.service.getUserDetails({ id, addressId });
  }
}
