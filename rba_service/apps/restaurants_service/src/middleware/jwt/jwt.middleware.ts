import { Injectable, NestMiddleware } from '@nestjs/common';
import { verifyToken } from '@clerk/backend';
import type { RestaurantAuthRequest } from '@rba_service/types';
import type { Response, NextFunction } from 'express';

@Injectable()
export class JwtMiddleware implements NestMiddleware {
  async use(req: RestaurantAuthRequest, res: Response, next: NextFunction) {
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
      if (!result || !result.sub || !result.o.id || !result.o.rol) {
        return res.status(401).json({
          message: 'Invalid or missing organization information in token',
        });
      }

      req.user = {
        userId: result.sub,
        // @ts-ignore
        userRole: result.o.rol,
        // @ts-ignore
        restaurantId: result.o.id,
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
