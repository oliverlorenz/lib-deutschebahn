import axios from 'axios';
import type { AxiosInstance } from 'axios';

export type TimetablesClientConfig = {
  clientId: string;
  apiKey: string;
};

const BASE_URL = 'https://apis.deutschebahn.com/db-api-marketplace/apis/timetables/v1';

export function createTimetablesClient(config: TimetablesClientConfig): AxiosInstance {
  return axios.create({
    baseURL: BASE_URL,
    headers: {
      'DB-Client-Id': config.clientId,
      'DB-Api-Key': config.apiKey,
    },
  });
}
