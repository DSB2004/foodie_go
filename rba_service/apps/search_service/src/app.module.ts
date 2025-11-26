import { Module } from '@nestjs/common';
import { ApiModule } from './api/api.module';
import { ElasticModule } from './elastic/elastic.module';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // <--- makes config available everywhere
      envFilePath: '.env', // <--- ensures .env is loaded
    }),
    // ... other modules
    ApiModule,
    ElasticModule,
  ],
})
export class AppModule {}
