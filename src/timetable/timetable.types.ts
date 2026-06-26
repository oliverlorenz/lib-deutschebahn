export type TrainInfo = {
  category: string;
  number: string;
  owner: string;
  type: string;
};

export type StopEvent = {
  plannedTime: Date;
  plannedPlatform: string;
  line?: string;
  plannedPath: string[];
  plannedDestination?: string;
};

export type TimetableStop = {
  id: string;
  trainInfo: TrainInfo;
  arrival?: StopEvent;
  departure?: StopEvent;
};

export type ChangedStopEvent = {
  changedTime?: Date;
  changedPlatform?: string;
  status?: 'a' | 'c' | 'd';
};

export type TimetableChange = {
  id: string;
  arrival?: ChangedStopEvent;
  departure?: ChangedStopEvent;
};

export type Departure = {
  id: string;
  trainInfo: TrainInfo;
  plannedDeparture: Date;
  actualDeparture?: Date;
  plannedPlatform: string;
  actualPlatform?: string;
  plannedDestination?: string;
  isCancelled: boolean;
};
