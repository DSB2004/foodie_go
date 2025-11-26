import { Injectable, NestMiddleware } from '@nestjs/common';
import { verifyToken } from '@clerk/express';
import { RestaurantAuthRequest } from '@rba_service/types';
import { Response } from 'express';
@Injectable()
export class JwtMiddleware implements NestMiddleware {
  async use(req: RestaurantAuthRequest, res: Response, next: () => void) {
    const authorization = req.headers['authorization'];
    if (!authorization)
      return res
        .json({ message: 'Authorization Token not provided' })
        .status(403);
    const result = await verifyToken(authorization.replace('Bearer ', ''), {
      audience: 'restaurants_service',
    });
    if (
      !result ||
      result === null ||
      !result.org_id ||
      !result.org_role ||
      result.org_id === 'org_34urIrs0OGp920JHs4cgRqK16Dd'
    )
      return res
        .json({ message: 'Authorization Token is expired or not valid' })
        .status(401);

    req.user = {
      userId: result.sub,
      userRole: result.org_role,
      restaurantId: result.org_id,
    };

    next();
  }
}
