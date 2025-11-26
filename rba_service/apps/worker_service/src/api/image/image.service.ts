import ImageKit from 'imagekit';
import { ConfigService } from '@nestjs/config';
import { BadRequestException, Injectable } from '@nestjs/common';

import { type Express } from 'express';
@Injectable()
export class ImageService {
  private imagekit: ImageKit;
  constructor(private config: ConfigService) {
    this.imagekit = new ImageKit({
      publicKey: this.config.get<string>('IMAGE_KIT_PUBLIC_KEY') as string,
      privateKey: this.config.get<string>('IMAGE_KIT_PRIVATE_KEY') as string,
      urlEndpoint: this.config.get<string>('IMAGE_KIT_URL') as string,
    });
  }

  async uploadImage({ file }: { file: Express.Multer.File }) {
    if (!file) throw new BadRequestException({ message: 'File not provided' });
    try {
      console.log(file);
      const result = await this.imagekit.upload({
        fileName: file.originalname,
        file: file.buffer,
      });

      return {
        message: 'Image added to queue',
        success: true,
        url: result.url,
      };
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}
