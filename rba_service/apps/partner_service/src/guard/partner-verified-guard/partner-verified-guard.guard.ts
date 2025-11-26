import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { db, Status } from 'src/lib/prisma';
import { AuthRequest } from '@rba_service/types';
@Injectable()
export class PartnerVerifiedGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest() as AuthRequest;
    const partnerId = request.user.authId;

    if (!partnerId)
      throw new ForbiddenException('Unauthorized: Partner not found');

    const partner = await db.partner.findUnique({
      where: { id: partnerId },
      select: {
        isDisabled: true,
      },
    });

    if (!partner || partner.isDisabled) {
      throw new ForbiddenException({
        message: 'Not authorised to perform operation',
      });
    }

    return true;
  }
}
