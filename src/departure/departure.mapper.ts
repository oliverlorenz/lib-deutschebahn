import type { RawDeparture, RawDepartureLine } from '../journey';
import type { Departure, DepartureLine } from './departure.types';

export class DepartureMapper {
  public static fromRawDepartures(raw: RawDeparture[]): Departure[] {
    return raw.map((d) => DepartureMapper.fromRawDeparture(d));
  }

  private static fromRawDeparture(raw: RawDeparture): Departure {
    return {
      id: raw.tripId,
      direction: raw.direction,
      line: raw.line !== undefined ? DepartureMapper.fromRawLine(raw.line) : undefined,
      plannedWhen: new Date(raw.plannedWhen),
      actualWhen: raw.when !== null ? new Date(raw.when) : undefined,
      plannedPlatform: raw.plannedPlatform ?? undefined,
      actualPlatform: raw.platform ?? undefined,
      isCancelled: raw.cancelled ?? false,
    };
  }

  private static fromRawLine(raw: RawDepartureLine): DepartureLine {
    return {
      id: raw.id,
      name: raw.name,
      product: raw.product,
    };
  }
}
