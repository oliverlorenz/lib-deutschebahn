import type { RawJourney, RawJourneysResult } from './journey.types';

export const rawJourneyFixture: RawJourney = {
  legs: [
    {
      origin: { type: 'stop', id: '8002549', name: 'Hamburg Hbf' },
      destination: { type: 'stop', id: '8000261', name: 'München Hbf' },
      plannedDeparture: '2023-12-01T12:00:00+01:00',
      departure: '2023-12-01T12:05:00+01:00',
      plannedDeparturePlatform: '7',
      departurePlatform: '7',
      plannedArrival: '2023-12-01T17:30:00+01:00',
      arrival: '2023-12-01T17:35:00+01:00',
      plannedArrivalPlatform: '23',
      arrivalPlatform: '23',
      line: { type: 'line', id: 'ice-79', name: 'ICE 79', product: 'nationalExpress' },
      direction: 'München Hbf',
      cancelled: false,
      walking: false,
    },
  ],
  refreshToken: 'T$A=1@O=Hamburg Hbf@',
};

export const rawJourneysResultFixture: RawJourneysResult = {
  journeys: [rawJourneyFixture],
  earlierRef: 'earlier-token',
  laterRef: 'later-token',
};

export const emptyJourneysResultFixture: RawJourneysResult = {
  journeys: [],
};
