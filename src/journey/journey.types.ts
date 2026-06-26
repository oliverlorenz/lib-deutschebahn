export type VendoClient = {
  journeys: (from: string, to: string, opt?: JourneysOptions) => Promise<RawJourneysResult>;
};

export type JourneysOptions = {
  results?: number;
  departure?: Date;
  arrival?: Date;
  transfers?: number;
};

export type RawJourneysResult = {
  journeys: RawJourney[];
  earlierRef?: string;
  laterRef?: string;
};

export type RawJourney = {
  legs: RawLeg[];
  refreshToken?: string;
};

export type RawLeg = {
  origin: RawStop;
  destination: RawStop;
  plannedDeparture: string;
  departure?: string;
  plannedDeparturePlatform?: string;
  departurePlatform?: string;
  plannedArrival: string;
  arrival?: string;
  plannedArrivalPlatform?: string;
  arrivalPlatform?: string;
  line?: RawLine;
  direction?: string;
  cancelled?: boolean;
  walking?: boolean;
};

export type RawStop = {
  type: string;
  id: string;
  name: string;
};

export type RawLine = {
  type: string;
  id?: string;
  name?: string;
  product?: string;
};

export type JourneyConnection = {
  legs: ConnectionLeg[];
  refreshToken?: string;
};

export type ConnectionLeg = {
  origin: ConnectionStop;
  destination: ConnectionStop;
  plannedDeparture: Date;
  actualDeparture?: Date;
  plannedDeparturePlatform?: string;
  actualDeparturePlatform?: string;
  plannedArrival: Date;
  actualArrival?: Date;
  plannedArrivalPlatform?: string;
  actualArrivalPlatform?: string;
  line?: ConnectionLine;
  direction?: string;
  isCancelled: boolean;
  isWalking: boolean;
};

export type ConnectionStop = {
  id: string;
  name: string;
};

export type ConnectionLine = {
  id?: string;
  name?: string;
  product?: string;
};
