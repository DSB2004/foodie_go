import { Injectable, NestMiddleware } from '@nestjs/common';
import { verifyToken } from '@clerk/backend';
import type { UserToken } from '@rba_service/types';
import type { Response, NextFunction } from 'express';

@Injectable()
export class JwtMiddleware implements NestMiddleware {
  async use(req: UserToken, res: Response, next: NextFunction) {

    const authorization = req.headers['authorization'];

    if (!authorization || !authorization.startsWith('Bearer ')) {
      return res
        .status(403)
        .json({ message: 'Authorization token not provided' });
    }

    const token = authorization.replace('Bearer ', '').trim();

    try {
      const result = await verifyToken(token, {
        jwtKey: process.env.CLERK_JWT_KEY,
      });

      // @ts-ignore
      if (!result || !result.sub) {
        return res.status(401).json({
          message: 'Invalid or missing organization information in token',
        });
      }
      req.user = {
        authId: result.sub,
      };

      next();
    } catch (error) {
      console.error('[JwtMiddleware] Token verification failed:', error);
      return res
        .status(401)
        .json({ message: 'Invalid or expired authorization token' });
    }
  }
}
