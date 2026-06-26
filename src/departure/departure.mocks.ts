import type { RawDeparture, RawDeparturesResult } from '../journey';
import type { Departure } from './departure.types';

export const rawDepartureFixture: RawDeparture = {
  tripId: '1|31431|28|86|17122017',
  direction: 'Hamburg-Altona',
  line: { id: 'ice-79', name: 'ICE 79', product: 'nationalExpress' },
  when: '2023-12-01T12:05:00+01:00',
  plannedWhen: '2023-12-01T12:00:00+01:00',
  platform: '7',
  plannedPlatform: '7',
  cancelled: false,
};

export const cancelledDepartureFixture: RawDeparture = {
  tripId: '1|30977|8|86|17122017',
  direction: 'Hamburg-Altona',
  line: { id: 's9', name: 'S9', product: 'suburban' },
  when: null,
  plannedWhen: '2023-12-01T12:10:00+01:00',
  platform: null,
  plannedPlatform: '2',
  cancelled: true,
};

export const rawDeparturesResultFixture: RawDeparturesResult = {
  departures: [rawDepartureFixture],
};

export const emptyDeparturesResultFixture: RawDeparturesResult = {
  departures: [],
};

export const mockDeparture: Departure = {
  id: '1|31431|28|86|17122017',
  direction: 'Hamburg-Altona',
  line: { id: 'ice-79', name: 'ICE 79', product: 'nationalExpress' },
  plannedWhen: new Date('2023-12-01T12:00:00+01:00'),
  actualWhen: new Date('2023-12-01T12:05:00+01:00'),
  plannedPlatform: '7',
  actualPlatform: '7',
  isCancelled: false,
};
