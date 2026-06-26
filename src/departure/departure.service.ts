import type { DeparturesOptions, VendoClient } from '../journey';
import { DepartureMapper } from './departure.mapper';
import type { Departure } from './departure.types';

export class DepartureService {
  public static createInstance(client: VendoClient): DepartureService {
    return new DepartureService(client);
  }

  constructor(private readonly client: VendoClient) {}

  public async getDepartures(
    stationId: string,
    opt?: DeparturesOptions,
  ): Promise<Departure[] | undefined> {
    const result = await this.client.departures(stationId, opt);
    const departures = DepartureMapper.fromRawDepartures(result.departures);
    if (departures.length === 0) {
      return undefined;
    }
    return departures;
  }

  public async getDeparturesOrFail(
    stationId: string,
    opt?: DeparturesOptions,
  ): Promise<Departure[]> {
    const result = await this.getDepartures(stationId, opt);
    if (result === undefined) {
      throw new Error(`No departures found for station "${stationId}"`);
    }
    return result;
  }
}
