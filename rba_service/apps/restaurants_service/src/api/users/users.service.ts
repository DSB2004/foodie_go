import { Injectable, NotFoundException } from '@nestjs/common';
import { clerk } from 'src/lib/clerk';
import { db } from 'src/lib/prisma';
import { CreateUserDTO, SuspendUserDTO, UpdateUserDTO } from './users.dto';
import { DecodedRestaurantTokenType } from '@rba_service/types';

@Injectable()
export class UsersService {
  async listUsers({
    page = 1,
    limit = 10,
    search,
  }: {
    page?: number;
    limit?: number;
    search?: string;
  }) {
    const where: any = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { email: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    const [items, total] = await Promise.all([
      db.restaurantUser.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      db.restaurantUser.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      users: items,
      page,
      limit,
      total,
      totalPages,
      prev: page === 1 ? null : page - 1,
      next: page < totalPages ? page + 1 : null,
      message: 'Listed users',
    };
  }

  async createUser({
    user,
    data,
  }: {
    user: DecodedRestaurantTokenType;
    data: CreateUserDTO;
  }) {
    const clerkUser = await clerk.users.createUser({
      emailAddress: [data.email],
      password: data.password,
      firstName: data.name,
    });

    await clerk.organizations.createOrganizationMembership({
      organizationId: user.restaurantId,
      userId: clerkUser.id,
      role: data.role ?? 'org:staff',
    });

    // Create restaurant user record in Prisma
    const restaurantUser = await db.restaurantUser.create({
      data: {
        userId: clerkUser.id,
        email: data.email,
        name: data.name,
        restaurantId: user.restaurantId,
        role: data.role,
      },
    });

    return {
      success: true,
      message: 'User created and added to organization successfully',
      user: restaurantUser,
    };
  }

  async updateUser({
    userId,
    data,
  }: { userId: string } & {
    user: DecodedRestaurantTokenType;
    data: UpdateUserDTO;
  }) {
    const existing = await db.restaurantUser.findUnique({
      where: { id: userId },
    });

    if (!existing) throw new NotFoundException('User not found');

    await clerk.users.updateUser(existing.userId, {
      firstName: data.name,
    });
    await clerk.organizations.updateOrganizationMembership({
      organizationId: existing.restaurantId,
      userId: existing.userId,
      role: data.role,
    });
    const updated = await db.restaurantUser.update({
      where: { id: userId },
      data: { name: data.name, role: data.role },
    });

    return {
      success: true,
      message: 'User updated successfully',
      user: updated,
    };
  }

  async markSuspended({
    userId,
    data,
  }: {
    user: DecodedRestaurantTokenType;
    userId: string;
    data: SuspendUserDTO;
  }) {
    const existing = await db.restaurantUser.findUnique({
      where: { id: userId },
    });

    if (!existing) throw new NotFoundException('User not found');

    const updated = await db.restaurantUser.update({
      where: { id: userId },
      data,
    });

    return {
      success: true,
      message: `User ${data.isSuspended ? 'suspended' : 'unsuspended'} successfully`,
      user: updated,
    };
  }

  async deleteUser({
    userId,
    user,
  }: {
    userId: string;
    user: DecodedRestaurantTokenType;
  }) {
    const existing = await db.restaurantUser.findUnique({
      where: { id: userId },
    });

    if (!existing) throw new NotFoundException('User not found');

    const memberships = await clerk.organizations.getOrganizationMembershipList(
      {
        organizationId: user.restaurantId,
      },
    );

    const membership = memberships.data.find(
      (m) => m.publicUserData?.userId === existing.userId,
    );

    if (membership) {
      await clerk.organizations.deleteOrganizationMembership({
        organizationId: existing.restaurantId,
        userId: existing.userId,
      });
    }
    await clerk.users.deleteUser(existing.userId);
    await db.restaurantUser.delete({
      where: { id: userId },
    });

    return {
      success: true,
      message: 'User deleted and removed from organization successfully',
    };
  }
}
