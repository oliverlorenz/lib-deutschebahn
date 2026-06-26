import type {
  ConnectionLeg,
  ConnectionLine,
  ConnectionStop,
  JourneyConnection,
  RawJourney,
  RawLeg,
  RawLine,
  RawStop,
} from './journey.types';

export class JourneyMapper {
  public static fromRawJourneys(raw: RawJourney[]): JourneyConnection[] {
    return raw.map((j) => JourneyMapper.fromRawJourney(j));
  }

  private static fromRawJourney(raw: RawJourney): JourneyConnection {
    return {
      legs: raw.legs.map((l) => JourneyMapper.fromRawLeg(l)),
      refreshToken: raw.refreshToken,
    };
  }

  private static fromRawStop(raw: RawStop): ConnectionStop {
    return {
      id: raw.id,
      name: raw.name,
    };
  }

  private static fromRawLine(raw: RawLine): ConnectionLine {
    return {
      id: raw.id,
      name: raw.name,
      product: raw.product,
    };
  }

  private static fromRawLeg(raw: RawLeg): ConnectionLeg {
    return {
      origin: JourneyMapper.fromRawStop(raw.origin),
      destination: JourneyMapper.fromRawStop(raw.destination),
      plannedDeparture: new Date(raw.plannedDeparture),
      actualDeparture: raw.departure !== undefined ? new Date(raw.departure) : undefined,
      plannedDeparturePlatform: raw.plannedDeparturePlatform,
      actualDeparturePlatform: raw.departurePlatform,
      plannedArrival: new Date(raw.plannedArrival),
      actualArrival: raw.arrival !== undefined ? new Date(raw.arrival) : undefined,
      plannedArrivalPlatform: raw.plannedArrivalPlatform,
      actualArrivalPlatform: raw.arrivalPlatform,
      line: raw.line !== undefined ? JourneyMapper.fromRawLine(raw.line) : undefined,
      direction: raw.direction,
      isCancelled: raw.cancelled ?? false,
      isWalking: raw.walking ?? false,
    };
  }
}
