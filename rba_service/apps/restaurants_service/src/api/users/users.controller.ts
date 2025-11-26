import {
  Controller,
  Body,
  Post,
  Patch,
  Get,
  Req,
  Query,
  Param,
  Delete,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDTO, SuspendUserDTO, UpdateUserDTO } from './users.dto';
import { type RestaurantAuthRequest } from '@rba_service/types';

@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}
  @Get('/')
  async handleListUser(
    @Query()
    { page, limit, search }: { page?: string; limit?: string; search?: string },
  ) {
    return await this.service.listUsers({
      page: Number(page),
      limit: Number(limit),
      search,
    });
  }

  @Post('/')
  async handleCreateUser(
    @Req() req: RestaurantAuthRequest,
    @Body() body: CreateUserDTO,
  ) {
    return await this.service.createUser({ user: req.user, data: body });
  }

  @Patch('/:id')
  async handleUpdateUser(
    @Param('id') id: string,
    @Req() req: RestaurantAuthRequest,
    @Body() body: UpdateUserDTO,
  ) {
    return await this.service.updateUser({
      userId: id,
      user: req.user,
      data: body,
    });
  }

  @Patch('/:id/suspend')
  async handleSuspendUser(
    @Param('id') id: string,
    @Req() req: RestaurantAuthRequest,
    @Body() body: SuspendUserDTO,
  ) {
    return await this.service.markSuspended({
      userId: id,
      user: req.user,
      data: body,
    });
  }

  @Delete('/:id')
  async handleDeleteUser(
    @Param('id') id: string,
    @Req() req: RestaurantAuthRequest,
  ) {
    return await this.service.deleteUser({
      userId: id,
      user: req.user,
    });
  }
}
