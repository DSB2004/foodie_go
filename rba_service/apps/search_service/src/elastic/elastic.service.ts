import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { Client } from '@opensearch-project/opensearch';

@Injectable()
export class ElasticService {
  constructor(@Inject('ELASTIC_CLIENT') private readonly es: Client) {}

  async getDocument<T>(index: string, id: string): Promise<T | null> {
    try {
      const { body } = await this.es.get({ index, id });
      return body._source as T;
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
