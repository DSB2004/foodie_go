import { Injectable, NestMiddleware } from '@nestjs/common';
import { AuthRequest } from '@rba_service/types';
import { Response } from 'express';
@Injectable()
export class VerifyMiddleware implements NestMiddleware {
  async use(req: AuthRequest, res: Response, next: () => void) {
    const details = req.user;
    if (!details) return res.json({ message: 'Forbidden access' }).status(403);

    next();
  }
}
