import { All, Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  constructor() {}

  @All('health')
  getHealth(): string {
    return 'Restaurant Service working!';
  }
}
