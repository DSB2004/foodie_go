import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class InternalGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request: Request = context.switchToHttp().getRequest();

    const apiKey = request.headers['x-internal-api-key'];
    if (!apiKey || apiKey !== process.env.INTERNAL_API_KEY) {
      console.log('[USER INTERNAL API] Failed to authenticate request');
      throw new UnauthorizedException('Invalid or missing internal API key');
    }

    return true;
  }
}
