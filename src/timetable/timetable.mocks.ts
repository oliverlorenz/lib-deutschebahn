import { mock } from 'jest-mock-extended';
import type { TimetableService } from './timetable.service';
import type { Departure, TimetableChange, TimetableStop } from './timetable.types';

export const mockTimetableService = mock<TimetableService>();

export const mockTimetableStop: TimetableStop = {
  id: '-1234567890-2312011200-1',
  trainInfo: { category: 'ICE', number: '123', owner: '80', type: 'p' },
  arrival: {
    plannedTime: new Date(2023, 11, 1, 11, 54, 0, 0),
    plannedPlatform: '3',
    line: 'ICE 123',
    plannedPath: ['Berlin Hbf', 'Hannover Hbf'],
    plannedDestination: 'Hamburg Hbf',
  },
  departure: {
    plannedTime: new Date(2023, 11, 1, 12, 0, 0, 0),
    plannedPlatform: '3',
    line: 'ICE 123',
    plannedPath: ['Hamburg-Altona'],
    plannedDestination: undefined,
  },
};

export const mockTimetableChange: TimetableChange = {
  id: '-1234567890-2312011200-1',
  departure: {
    changedTime: new Date(2023, 11, 1, 12, 15, 0, 0),
    changedPlatform: '4',
    status: 'd',
  },
};

export const mockDeparture: Departure = {
  id: '-1234567890-2312011200-1',
  trainInfo: { category: 'ICE', number: '123', owner: '80', type: 'p' },
  plannedDeparture: new Date(2023, 11, 1, 12, 0, 0, 0),
  actualDeparture: new Date(2023, 11, 1, 12, 15, 0, 0),
  plannedPlatform: '3',
  actualPlatform: '4',
  plannedDestination: undefined,
  isCancelled: false,
};

export const planXmlFixture = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<timetable station="Hamburg Hbf" eva="8002549">
  <s id="-1234567890-2312011200-1" eva="8002549">
    <tl f="N" t="p" o="80" c="ICE" n="123"/>
    <ar pt="2312011154" pp="3" l="ICE 123" ppth="Berlin Hbf|Hannover Hbf" pde="Hamburg Hbf"/>
    <dp pt="2312011200" pp="3" l="ICE 123" ppth="Hamburg-Altona"/>
  </s>
</timetable>`;

export const changesXmlFixture = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<timetable station="Hamburg Hbf" eva="8002549">
  <s id="-1234567890-2312011200-1">
    <dp ct="2312011215" cp="4" cs="d"/>
  </s>
</timetable>`;

export const emptyTimetableXmlFixture = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<timetable station="Hamburg Hbf" eva="8002549"/>`;
