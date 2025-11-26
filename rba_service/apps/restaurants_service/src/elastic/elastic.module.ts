import { Module } from '@nestjs/common';
import { ElasticService } from './elastic.service';
import { ElasticController } from './elastic.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Client } from '@opensearch-project/opensearch';

@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: 'ELASTIC_CLIENT',
      useFactory: (configService: ConfigService) => {
        const node =
          configService.get<string>('ELASTICSEARCH_URL') ||
          'http://localhost:9200';

        const username =
          configService.get<string>('ELASTIC_USERNAME') || 'elastic';
        const password = configService.get<string>('ELASTIC_PASSWORD') || '';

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

  controllers: [ElasticController],
  exports: [ElasticService],
})
export class ElasticModule {}
