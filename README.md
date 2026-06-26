# lib-deutschebahn

TypeScript client library for Deutsche Bahn data, powered by [db-vendo-client](https://github.com/public-transport/db-vendo-client). No API key required.

## Installation

```bash
npm install @oliverlorenz/lib-deutschebahn
```

## Usage

### Setup

```typescript
import {
  createVendoClient,
  StationService,
  DepartureService,
  JourneyService,
} from '@oliverlorenz/lib-deutschebahn';

const client = await createVendoClient({
  userAgent: 'your-project/1.0 contact@example.com',
});

const stationService = StationService.createInstance(client);
const departureService = DepartureService.createInstance(client);
const journeyService = JourneyService.createInstance(client);
```

### Find stations

```typescript
// Returns Station[] | undefined (undefined if no match)
const stations = await stationService.findStations('Hamburg');

// Throws if no stations found
const stations = await stationService.findStationsOrFail('Hamburg Hbf');
// → [{ id: '8002549', name: 'Hamburg Hbf' }, …]
```

### Get departure board

```typescript
// Returns Departure[] | undefined
const departures = await departureService.getDepartures('8002549', { duration: 30 });

// Throws if no departures found
const departures = await departureService.getDeparturesOrFail('8002549', { results: 10 });

departures.forEach((dep) => {
  console.log(dep.line?.name, dep.direction);
  console.log('Planned:', dep.plannedWhen, 'Track:', dep.plannedPlatform);
  console.log('Actual: ', dep.actualWhen ?? '—', 'Track:', dep.actualPlatform ?? dep.plannedPlatform);
  console.log('Cancelled:', dep.isCancelled);
});
```

### Search journeys

```typescript
// Returns JourneyConnection[] | undefined
const journeys = await journeyService.searchJourneys('8002549', '8000261', {
  departure: new Date(),
  results: 5,
});

// Throws if no journeys found
const journeys = await journeyService.searchJourneysOrFail('8002549', '8000261');
```

## API reference

### `createVendoClient(config)`

Creates a db-vendo-client instance. The returned client can be passed to all service constructors.

| Parameter | Type | Description |
|---|---|---|
| `config.userAgent` | `string` | Identify your project — use a URL or contact email |

### `StationService`

| Method | Returns | Description |
|---|---|---|
| `findStations(query, opt?)` | `Promise<Station[] \| undefined>` | Search by name; `undefined` if no match |
| `findStationsOrFail(query, opt?)` | `Promise<Station[]>` | Throws if no match |

### `DepartureService`

| Method | Returns | Description |
|---|---|---|
| `getDepartures(stationId, opt?)` | `Promise<Departure[] \| undefined>` | Departure board; `undefined` if empty |
| `getDeparturesOrFail(stationId, opt?)` | `Promise<Departure[]>` | Throws if empty |

### `JourneyService`

| Method | Returns | Description |
|---|---|---|
| `searchJourneys(from, to, opt?)` | `Promise<JourneyConnection[] \| undefined>` | Connection search; `undefined` if none found |
| `searchJourneysOrFail(from, to, opt?)` | `Promise<JourneyConnection[]>` | Throws if none found |

### Types

```typescript
type Station = { id: string; name: string };

type DepartureLine = { id?: string; name?: string; product?: string };

type Departure = {
  id: string;
  direction?: string;
  line?: DepartureLine;
  plannedWhen: Date;
  actualWhen?: Date;
  plannedPlatform?: string;
  actualPlatform?: string;
  isCancelled: boolean;
};

type ConnectionLine = { id?: string; name?: string; product?: string };

type ConnectionStop = { id: string; name: string };

type ConnectionLeg = {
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

type JourneyConnection = { legs: ConnectionLeg[]; refreshToken?: string };
```
