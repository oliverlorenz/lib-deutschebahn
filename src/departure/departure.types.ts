export type Departure = {
  id: string;
  direction?: string;
  line?: DepartureLine;
  plannedWhen: Date;
  actualWhen?: Date;
  plannedPlatform?: string;
  actualPlatform?: string;
  isCancelled: boolean;
};

export type DepartureLine = {
  id?: string;
  name?: string;
  product?: string;
};
