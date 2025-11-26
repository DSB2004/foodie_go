import { Module } from '@nestjs/common';
import { ElasticService } from './elastic.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Client } from '@opensearch-project/opensearch';

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: 'ELASTIC_CLIENT',
      useFactory: (configService: ConfigService) => {
        const node =
          configService.getOrThrow<string>('ELASTICSEARCH_URL') ||
          'http://localhost:9200';

        const username =
          configService.getOrThrow<string>('ELASTIC_USERNAME') || 'elastic';
        const password =
          configService.getOrThrow<string>('ELASTIC_PASSWORD') || '';

        const client = new Client({
          node,
          auth: { username, password },
          ssl: { rejectUnauthorized: false },
        });

        return client;
      },
      inject: [ConfigService],
    },
    ElasticService,
  ],
  exports: [ElasticService],
})
export class ElasticModule {}
