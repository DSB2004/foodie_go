import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';

import { type Express } from 'express';
import { FileInterceptor } from '@nestjs/platform-express';
import { ImageService } from './image.service';
@Controller('image')
export class ImageController {
  constructor(private readonly service: ImageService) {}
  @Post('upload')
  @UseInterceptors(FileInterceptor('image'))
  upload(@UploadedFile() file: Express.Multer.File) {
    return this.service.uploadImage({ file });
  }
}
