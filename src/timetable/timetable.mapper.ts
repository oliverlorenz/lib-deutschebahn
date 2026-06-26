import { XMLParser } from 'fast-xml-parser';
import type {
  ChangedStopEvent,
  Departure,
  StopEvent,
  TimetableChange,
  TimetableStop,
  TrainInfo,
} from './timetable.types';

type RawTrainLine = {
  f?: string;
  t: string;
  o: string;
  c: string;
  n: string;
};

type RawStopEvent = {
  pt?: string;
  pp?: string;
  l?: string;
  ppth?: string;
  pde?: string;
};

type RawChangedStopEvent = {
  ct?: string;
  cp?: string;
  cs?: string;
};

type RawStop = {
  id: string;
  tl?: RawTrainLine;
  ar?: RawStopEvent;
  dp?: RawStopEvent;
};

type RawChangedStop = {
  id: string;
  ar?: RawChangedStopEvent;
  dp?: RawChangedStopEvent;
};

type TimetableXml = {
  timetable?: { s?: RawStop[] } | '';
};

type ChangesXml = {
  timetable?: { s?: RawChangedStop[] } | '';
};

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  isArray: (tagName: string): boolean => tagName === 's',
});

function parseDbTime(dbTime: string): Date {
  const year = 2000 + parseInt(dbTime.slice(0, 2), 10);
  const month = parseInt(dbTime.slice(2, 4), 10) - 1;
  const day = parseInt(dbTime.slice(4, 6), 10);
  const hour = parseInt(dbTime.slice(6, 8), 10);
  const minute = parseInt(dbTime.slice(8, 10), 10);
  return new Date(year, month, day, hour, minute, 0, 0);
}

function mapTrainInfo(raw: RawTrainLine): TrainInfo {
  return {
    category: raw.c,
    number: raw.n,
    owner: raw.o,
    type: raw.t,
  };
}

function mapStopEvent(raw: RawStopEvent): StopEvent | undefined {
  if (raw.pt === undefined) {
    return undefined;
  }
  return {
    plannedTime: parseDbTime(raw.pt),
    plannedPlatform: raw.pp ?? '',
    line: raw.l,
    plannedPath: raw.ppth !== undefined ? raw.ppth.split('|').filter((s) => s !== '') : [],
    plannedDestination: raw.pde,
  };
}

function mapChangedStopEvent(raw: RawChangedStopEvent): ChangedStopEvent {
  return {
    changedTime: raw.ct !== undefined ? parseDbTime(raw.ct) : undefined,
    changedPlatform: raw.cp,
    status: raw.cs === 'a' || raw.cs === 'c' || raw.cs === 'd' ? raw.cs : undefined,
  };
}

export class TimetableMapper {
  public static planFromXml(xml: string): TimetableStop[] {
    const parsed = parser.parse(xml) as TimetableXml;
    if (parsed.timetable === '' || parsed.timetable === undefined) {
      return [];
    }
    const stops = parsed.timetable.s ?? [];
    return stops.flatMap((s): TimetableStop[] => {
      if (s.tl === undefined) {
        return [];
      }
      const arrival = s.ar !== undefined ? mapStopEvent(s.ar) : undefined;
      const departure = s.dp !== undefined ? mapStopEvent(s.dp) : undefined;
      return [
        {
          id: s.id,
          trainInfo: mapTrainInfo(s.tl),
          arrival,
          departure,
        },
      ];
    });
  }

  public static changesFromXml(xml: string): TimetableChange[] {
    const parsed = parser.parse(xml) as ChangesXml;
    if (parsed.timetable === '' || parsed.timetable === undefined) {
      return [];
    }
    const stops = parsed.timetable.s ?? [];
    return stops.map((s): TimetableChange => {
      return {
        id: s.id,
        arrival: s.ar !== undefined ? mapChangedStopEvent(s.ar) : undefined,
        departure: s.dp !== undefined ? mapChangedStopEvent(s.dp) : undefined,
      };
    });
  }

  public static mergePlanAndChanges(
    plan: TimetableStop[],
    changes: TimetableChange[],
  ): Departure[] {
    const changesMap = new Map<string, TimetableChange>(changes.map((c) => [c.id, c]));

    return plan.flatMap((stop): Departure[] => {
      if (stop.departure === undefined) {
        return [];
      }
      const change = changesMap.get(stop.id);
      const dep = stop.departure;
      return [
        {
          id: stop.id,
          trainInfo: stop.trainInfo,
          plannedDeparture: dep.plannedTime,
          actualDeparture: change?.departure?.changedTime,
          plannedPlatform: dep.plannedPlatform,
          actualPlatform: change?.departure?.changedPlatform,
          plannedDestination: dep.plannedDestination,
          isCancelled: change?.departure?.status === 'c',
        },
      ];
    });
  }
}
