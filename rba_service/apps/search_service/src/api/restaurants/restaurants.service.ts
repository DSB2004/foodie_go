import { ElasticService } from 'src/elastic/elastic.service';
import {
  BadRequestException,
  Injectable,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Injectable()
export class RestaurantsService {
  constructor(private readonly es: ElasticService) {}

  async search(filter: {
    lat?: string;
    lon?: string;
    name?: string;
    cuisine?: string[] | string;
    foodType?: string[] | string;
  }) {
    const { lat, lon } = filter;

    console.log(filter);

    if (!lat || !lon) {
      throw new BadRequestException({ message: 'lat or lon missing' });
    }

    const must: any[] = [];

    // ----------------------------
    // ✔ name filter - partial match
    // ----------------------------
    if (filter.name) {
      must.push({
        match: {
          name: {
            query: filter.name,
            operator: 'and',
          },
        },
      });
    }

    // ----------------------------
    // ✔ cuisine filter (array-any)
    // ----------------------------
    const cuisines = Array.isArray(filter.cuisine)
      ? filter.cuisine
      : filter.cuisine
        ? [filter.cuisine]
        : [];

    if (cuisines.length > 0) {
      must.push({
        terms: {
          cuisines: cuisines,
        },
      });
    }

    // ----------------------------
    // ✔ foodType filter (array-any)
    // ----------------------------
    const foodTypes = Array.isArray(filter.foodType)
      ? filter.foodType
      : filter.foodType
        ? [filter.foodType]
        : [];

    if (foodTypes.length > 0) {
      must.push({
        terms: {
          foodTypes: foodTypes,
        },
      });
    }

    const query = must.length > 0 ? { bool: { must } } : { match_all: {} };

    const { ids, results } = await this.es.runQuery(
      'restaurants',
      query,
      [
        {
          _geo_distance: {
            location: { lat: Number(lat), lon: Number(lon) },
            order: 'asc',
            unit: 'km',
          },
        },
      ],
      50,
      true,
    );

    const restaurants = results.map((r, i) => ({
      id: ids[i],
      // @ts-ignore
      ...r,
    }));

    return { message: 'Restaurant list', filter, restaurants };
  }

  async get(id: string) {
    const restaurant = await this.es.getDocument('restaurants', id);
    if (!restaurant)
      throw new HttpException('Restaurant not found', HttpStatus.NOT_FOUND);
    const { results: dishes } = await this.es.runQuery(
      'dishes',
      {
        term: { restaurantId: id },
      },
      [],
      200,
      true,
    );

    return {
      message: 'Restaurant found',
      restaurant,
      dishes,
    };
  }
}
