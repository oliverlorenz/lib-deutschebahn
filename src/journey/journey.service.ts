import { JourneyMapper } from './journey.mapper';
import type { JourneyConnection, JourneysOptions, VendoClient } from './journey.types';

export class JourneyService {
  public static createInstance(client: VendoClient): JourneyService {
    return new JourneyService(client);
  }

  constructor(private readonly client: VendoClient) {}

  public async searchJourneys(
    from: string,
    to: string,
    options?: JourneysOptions,
  ): Promise<JourneyConnection[] | undefined> {
    const result = await this.client.journeys(from, to, options);
    const connections = JourneyMapper.fromRawJourneys(result.journeys);
    if (connections.length === 0) {
      return undefined;
    }
    return connections;
  }

  public async searchJourneysOrFail(
    from: string,
    to: string,
    options?: JourneysOptions,
  ): Promise<JourneyConnection[]> {
    const result = await this.searchJourneys(from, to, options);
    if (result === undefined) {
      throw new Error(`No journeys found from "${from}" to "${to}"`);
    }
    return result;
  }
}
