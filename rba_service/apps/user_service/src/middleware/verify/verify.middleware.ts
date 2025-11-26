import { Injectable, NestMiddleware } from '@nestjs/common';
import { AuthRequest, Role } from '@rba_service/types';
import { Response } from 'express';
@Injectable()
export class VerifyMiddleware implements NestMiddleware {
  async use(req: AuthRequest, res: Response, next: () => void) {
    const details = req.user;
    if (!details) return res.status(403).json({ message: 'Forbidden access' });

    if (details.role.toLowerCase() !== Role.USER.toLowerCase())
      return res
        .status(403)
        .json({ message: 'Access denied! Only USER can access this route' });

    next();
  }
}
