export const EMAIL_QUEUE = 'email';
export const EMAIL_LOG_PREFIX = '[EMAIL WORKER]';

export const IMAGE_QUEUE = 'image';
export const IMAGE_LOG_PREFIX = '[IMAGE WORKER]';

export interface EMAIL_TYPE {
  email: string;
  content: string;
  subject: string;
  text?: string;
}

export enum FileType {
  USER_IMAGE = 'user.image',
  RESTAURENT_IMAGE = 'restaurent.image',
  CUISINE_IMAGE = 'cuisine.image',
  VEHICLE_IMAGE = 'vehicle.image',
  PARTNER_IMAGE = 'partner.image',
}
export interface ImageUploadRes {
  fileId: string;
  name: string;
  size: number;
  versionInfo: Record<any, any>;
  filePath: string;
  url: string;
  fileType: string;
  height: number;
  width: number;
  thumbnailUrl: string;
  AITags: string | null;
  description: string | null;
}

export interface FileMetaData {
  type: FileType;
  relatedId: string;
  extra: Record<string, any>;
}

export interface ImageType {
  file: string;
  metadata: FileMetaData;
}
export interface ImageUploadKafkaEvent {
  metadata: FileMetaData;
  res: ImageUploadRes;
  timestamp: string;
  id: string;
}

export const IMAGE_UPLOAD_KAFKA_TOPIC = 'image-upload';
