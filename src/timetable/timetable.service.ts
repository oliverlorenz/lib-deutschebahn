import type { AxiosInstance } from 'axios';
import { TimetableMapper } from './timetable.mapper';
import type { Departure, TimetableChange, TimetableStop } from './timetable.types';

export class TimetableService {
  public static createInstance(axios: AxiosInstance): TimetableService {
    return new TimetableService(axios);
  }

  constructor(private readonly axios: AxiosInstance) {}

  public async getPlan(
    evaNo: string,
    date: string,
    hour: string,
  ): Promise<TimetableStop[] | undefined> {
    const response = await this.axios.get<string>(`/plan/${evaNo}/${date}/${hour}`);
    const stops = TimetableMapper.planFromXml(response.data);
    if (stops.length === 0) {
      return undefined;
    }
    return stops;
  }

  public async getPlanOrFail(evaNo: string, date: string, hour: string): Promise<TimetableStop[]> {
    const result = await this.getPlan(evaNo, date, hour);
    if (result === undefined) {
      throw new Error(`No timetable plan found for station ${evaNo} on ${date} at hour ${hour}`);
    }
    return result;
  }

  public async getFullChanges(evaNo: string): Promise<TimetableChange[] | undefined> {
    const response = await this.axios.get<string>(`/fchg/${evaNo}`);
    const changes = TimetableMapper.changesFromXml(response.data);
    if (changes.length === 0) {
      return undefined;
    }
    return changes;
  }

  public async getFullChangesOrFail(evaNo: string): Promise<TimetableChange[]> {
    const result = await this.getFullChanges(evaNo);
    if (result === undefined) {
      throw new Error(`No full changes found for station ${evaNo}`);
    }
    return result;
  }

  public async getRecentChanges(evaNo: string): Promise<TimetableChange[] | undefined> {
    const response = await this.axios.get<string>(`/rchg/${evaNo}`);
    const changes = TimetableMapper.changesFromXml(response.data);
    if (changes.length === 0) {
      return undefined;
    }
    return changes;
  }

  public async getRecentChangesOrFail(evaNo: string): Promise<TimetableChange[]> {
    const result = await this.getRecentChanges(evaNo);
    if (result === undefined) {
      throw new Error(`No recent changes found for station ${evaNo}`);
    }
    return result;
  }

  public async getDepartures(
    evaNo: string,
    date: string,
    hour: string,
  ): Promise<Departure[] | undefined> {
    const plan = await this.getPlan(evaNo, date, hour);
    if (plan === undefined) {
      return undefined;
    }
    const changes = await this.getFullChanges(evaNo);
    return TimetableMapper.mergePlanAndChanges(plan, changes ?? []);
  }

  public async getDeparturesOrFail(
    evaNo: string,
    date: string,
    hour: string,
  ): Promise<Departure[]> {
    const result = await this.getDepartures(evaNo, date, hour);
    if (result === undefined) {
      throw new Error(`No departures found for station ${evaNo} on ${date} at hour ${hour}`);
    }
    return result;
  }
}
