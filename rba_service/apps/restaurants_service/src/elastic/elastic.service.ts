import { Injectable, Inject, OnModuleInit, Logger } from '@nestjs/common';
import { Client } from '@opensearch-project/opensearch';

@Injectable()
export class ElasticService implements OnModuleInit {
  private readonly logger = new Logger(ElasticService.name);

  constructor(@Inject('ELASTIC_CLIENT') private readonly es: Client) {}

  async onModuleInit() {
    const indices = [
      {
        name: 'restaurants',
        mappings: {
          properties: {
            id: { type: 'keyword' },
            name: {
              type: 'text',
              fields: {
                keyword: { type: 'keyword' },
              },
            },
            previewImg: { type: 'text' },
            cuisines: { type: 'keyword' },
            foodTypes: { type: 'keyword' },
            address: {
              type: 'object',
              dynamic: true,
            },
            location: { type: 'geo_point' },
            keywords: { type: 'keyword' },
            isActive: { type: 'boolean' },
            isDisabled: { type: 'boolean' },
            createdAt: { type: 'date' },
            updatedAt: { type: 'date' },
            orgId: { type: 'text' },
            description: { type: 'text' },
            phoneNo: { type: 'text' },
            website: { type: 'text' },
            alternativePhoneNo: { type: 'text' },
          },
        },
      },

      {
        name: 'dishes',
        mappings: {
          properties: {
            id: { type: 'keyword' },
            restaurantId: { type: 'keyword' },
            name: {
              type: 'text',
              fields: { keyword: { type: 'keyword' } },
            },
            description: { type: 'text' },
            previewImg: { type: 'text' },
            price: { type: 'float' },
            category: { type: 'keyword' },
            foodType: { type: 'keyword' },
            isAvailable: { type: 'boolean' },
            createdAt: { type: 'date' },
            updatedAt: { type: 'date' },
          },
        },
      },
    ];

    for (const index of indices) {
      const { body: exists } = await this.es.indices.exists({
        index: index.name,
      });
      if (!exists) {
        await this.es.indices.create({
          index: index.name,
          body: { mappings: index.mappings as any },
        });
        this.logger.log(`✅ Created index: ${index.name}`);
      } else {
        this.logger.log(`ℹ️ Index already exists: ${index.name}`);
      }
    }
  }

  async indexDocument(index: string, id: string, data: Record<string, any>) {
    const { body } = await this.es.index({
      index,
      id,
      body: data,
      refresh: 'wait_for',
    });
    return body;
  }

  async getDocument<T>(index: string, id: string): Promise<T | null> {
    try {
      const { body } = await this.es.get({ index, id });
      return body._source as T;
    } catch (error: any) {
      if (error.meta?.statusCode === 404) return null;
      throw error;
    }
  }

  async updateDocument(
    index: string,
    id: string,
    partialDoc: Record<string, any>,
  ) {
    const { body } = await this.es.update({
      index,
      id,
      body: { doc: partialDoc },
      refresh: 'wait_for',
    });
    return body;
  }

  async removeDocument(index: string, id: string) {
    try {
      const { body } = await this.es.delete({
        index,
        id,
        refresh: 'wait_for',
      });
      return body;
    } catch (error: any) {
      if (error.meta?.statusCode === 404) return null;
      throw error;
    }
  }

  async findByField<T>(
    index: string,
    field: string,
    value: string,
  ): Promise<T[]> {
    const { body } = await this.es.search({
      index,
      body: {
        query: {
          term: { [field]: value },
        },
      },
    });

    return (body.hits.hits || []).map((hit: any) => hit._source as T);
  }

  async runQuery<T>(
    index: string,
    query: Record<string, any>,
    sort?: any[],
    size: number = 10,
    source: boolean | string[] = true,
  ): Promise<{ ids: string[]; results: T[] }> {
    const { body } = await this.es.search({
      index,
      body: {
        query,
        sort,
        size,
        _source: source,
      },
    });

    return {
      ids: (body.hits.hits || [])
        .map((h: any) => h._id)
        .filter((id: any): id is string => typeof id === 'string'),
      results: (body.hits.hits || []).map((h: any) => h._source as T),
    };
  }
}
