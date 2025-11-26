// for file service

export enum FileType {
  USER_IMAGE = "user.image",

  PARTNER_IMAGE = "partner.image",
  VEHICLE_IMAGE = "vehicle.image",

  RESTAURENT_IMAGE = "restaurent.image",
  CUISINE_IMAGE = "cuisine.image",
  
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

export interface ImageUploadKafkaMessage {
  metadata: FileMetaData;
  upload: ImageUploadRes;
  timestamp: string;
  id: string;
}

//  for partner service
export interface PartnerVerifiedKafkaMessage {
  partnerId: string;
  licenseVerified: boolean;
  governmentIdVerified: boolean;
  backgroundVerified: boolean;
}
