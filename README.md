# lib-deutschebahn

TypeScript client library for the [Deutsche Bahn Timetables API](https://developers.deutschebahn.com/db-api-marketplace/apis/product/timetables).

## Installation

```bash
npm install @oliverlorenz/lib-deutschebahn
```

## Usage

### Setup

```typescript
import {
  createTimetablesClient,
  StationService,
  TimetableService,
} from '@oliverlorenz/lib-deutschebahn';

const client = createTimetablesClient({
  clientId: 'your-db-client-id',
  apiKey: 'your-db-api-key',
});

const stationService = StationService.createInstance(client);
const timetableService = TimetableService.createInstance(client);
```

### Find stations

```typescript
// Returns Station[] | undefined (undefined if no match)
const stations = await stationService.findStations('Hamburg');

// Throws if no stations found
const stations = await stationService.findStationsOrFail('Hamburg Hbf');
// → [{ evaNo: '8002549', name: 'Hamburg Hbf', ds100: 'AH', db: true }]
```

### Get departure board (planned + real-time)

```typescript
// date format: YYMMDD, hour format: HH (zero-padded)
const departures = await timetableService.getDeparturesOrFail('8002549', '231201', '12');

departures.forEach((dep) => {
  console.log(dep.trainInfo.category, dep.trainInfo.number);
  console.log('Planned:', dep.plannedDeparture, 'Track:', dep.plannedPlatform);
  console.log('Actual: ', dep.actualDeparture ?? '—', 'Track:', dep.actualPlatform ?? dep.plannedPlatform);
  console.log('Cancelled:', dep.isCancelled);
});
```

### Low-level access

```typescript
// Planned timetable only
const plan = await timetableService.getPlanOrFail('8002549', '231201', '12');

// All current real-time deviations
const changes = await timetableService.getFullChanges('8002549');

// Changes from the last few minutes only
const recent = await timetableService.getRecentChanges('8002549');
```

## API reference

### `createTimetablesClient(config)`

Creates an Axios instance pre-configured for the DB Timetables API.

| Parameter | Type | Description |
|---|---|---|
| `config.clientId` | `string` | `DB-Client-Id` header value |
| `config.apiKey` | `string` | `DB-Api-Key` header value |

### `StationService`

| Method | Returns | Description |
|---|---|---|
| `findStations(pattern)` | `Promise<Station[] \| undefined>` | Search by name; `undefined` if no match |
| `findStationsOrFail(pattern)` | `Promise<Station[]>` | Throws if no match |

### `TimetableService`

| Method | Returns | Description |
|---|---|---|
| `getPlan(evaNo, date, hour)` | `Promise<TimetableStop[] \| undefined>` | Planned timetable for one hour |
| `getPlanOrFail(evaNo, date, hour)` | `Promise<TimetableStop[]>` | Throws if empty |
| `getFullChanges(evaNo)` | `Promise<TimetableChange[] \| undefined>` | All current real-time deviations |
| `getFullChangesOrFail(evaNo)` | `Promise<TimetableChange[]>` | Throws if empty |
| `getRecentChanges(evaNo)` | `Promise<TimetableChange[] \| undefined>` | Changes from the last few minutes |
| `getRecentChangesOrFail(evaNo)` | `Promise<TimetableChange[]>` | Throws if empty |
| `getDepartures(evaNo, date, hour)` | `Promise<Departure[] \| undefined>` | Plan merged with full changes |
| `getDeparturesOrFail(evaNo, date, hour)` | `Promise<Departure[]>` | Throws if empty |

### Types

```typescript
type Station = { evaNo: string; name: string; ds100: string; db: boolean };

type TrainInfo = { category: string; number: string; owner: string; type: string };

type StopEvent = {
  plannedTime: Date;
  plannedPlatform: string;
  line?: string;
  plannedPath: string[];
  plannedDestination?: string;
};

type TimetableStop = { id: string; trainInfo: TrainInfo; arrival?: StopEvent; departure?: StopEvent };

type TimetableChange = {
  id: string;
  arrival?: { changedTime?: Date; changedPlatform?: string; status?: 'a' | 'c' | 'd' };
  departure?: { changedTime?: Date; changedPlatform?: string; status?: 'a' | 'c' | 'd' };
};

type Departure = {
  id: string;
  trainInfo: TrainInfo;
  plannedDeparture: Date;
  actualDeparture?: Date;
  plannedPlatform: string;
  actualPlatform?: string;
  plannedDestination?: string;
  isCancelled: boolean;
};
```

> **Note on times:** All `Date` objects reflect CET/CEST (German local time) as returned by the DB API. The library does not perform timezone conversion.

## Credentials

Register at the [DB API Marketplace](https://developers.deutschebahn.com/db-api-marketplace) and subscribe to the **Timetables** free plan to obtain `clientId` and `apiKey`.
