import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const start = Date.now();

    const getISTTime = () => {
      return new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date());
    };

    const istTime = getISTTime();
    console.log(`[${istTime}] ${req.method} ${req.originalUrl}`);

    if (req.body && Object.keys(req.body).length) {
      const bodyCopy = { ...req.body };
      if (bodyCopy.password) bodyCopy.password = '******'; // mask passwords
      console.log('Request Body:', JSON.stringify(bodyCopy));
    }

    res.on('finish', () => {
      const duration = Date.now() - start;
      const finishTime = getISTTime();
      console.log(
        `[${finishTime}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`,
      );
    });

    next();
  }
}
