import type { RawLocation } from '../journey';
import type { Station } from './station.types';

export const mockStation: Station = {
  id: '8002549',
  name: 'Hamburg Hbf',
};

export const rawLocationFixture: RawLocation = {
  type: 'stop',
  id: '8002549',
  name: 'Hamburg Hbf',
};

export const rawLocationsFixture: RawLocation[] = [
  rawLocationFixture,
  { type: 'stop', id: '8000157', name: 'Hamburg Altona' },
];

export const poiLocationFixture: RawLocation = {
  type: 'location',
  id: '900980709',
  name: 'Berlin, Alexanderplatz',
};
