import type { AxiosInstance } from 'axios';
import { StationMapper } from './station.mapper';
import type { Station } from './station.types';

export class StationService {
  public static createInstance(axios: AxiosInstance): StationService {
    return new StationService(axios);
  }

  constructor(private readonly axios: AxiosInstance) {}

  public async findStations(pattern: string): Promise<Station[] | undefined> {
    const response = await this.axios.get<string>(`/station/${encodeURIComponent(pattern)}`);
    const stations = StationMapper.fromXml(response.data);
    if (stations.length === 0) {
      return undefined;
    }
    return stations;
  }

  public async findStationsOrFail(pattern: string): Promise<Station[]> {
    const result = await this.findStations(pattern);
    if (result === undefined) {
      throw new Error(`No stations found matching: "${pattern}"`);
    }
    return result;
  }
}
