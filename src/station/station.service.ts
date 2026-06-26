import type { LocationsOptions, VendoClient } from '../journey';
import type { Station } from './station.types';

export class StationService {
  public static createInstance(client: VendoClient): StationService {
    return new StationService(client);
  }

  constructor(private readonly client: VendoClient) {}

  public async findStations(query: string, opt?: LocationsOptions): Promise<Station[] | undefined> {
    const results = await this.client.locations(query, { ...opt, stops: true });
    const stations = results
      .filter((l) => l.type === 'stop')
      .map((l) => ({ id: l.id, name: l.name }));
    if (stations.length === 0) {
      return undefined;
    }
    return stations;
  }

  public async findStationsOrFail(query: string, opt?: LocationsOptions): Promise<Station[]> {
    const result = await this.findStations(query, opt);
    if (result === undefined) {
      throw new Error(`No stations found matching: "${query}"`);
    }
    return result;
  }
}
