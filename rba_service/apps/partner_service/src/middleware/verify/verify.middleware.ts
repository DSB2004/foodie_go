import { Injectable, NestMiddleware } from '@nestjs/common';
import { AuthRequest, Role } from '@rba_service/types';
import { Response } from 'express';
@Injectable()
export class VerifyMiddleware implements NestMiddleware {
  async use(req: AuthRequest, res: Response, next: () => void) {
    // const details = req.user;
    // // console.log(details);
    // if (!details) return res.json({ message: 'Forbidden access' }).status(403);

    // if (details.role !== Role.PARTNER)
    //   return res.json({ message: 'Access denied' }).status(403);

    next();
  }
}
