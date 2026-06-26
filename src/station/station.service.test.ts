import { mock } from 'jest-mock-extended';
import type { AxiosInstance, AxiosResponse } from 'axios';
import { StationService } from './station.service';
import { emptyStationXmlFixture, stationXmlFixture } from './station.mocks';

const mockAxios = mock<AxiosInstance>();

const service = new StationService(mockAxios);

function makeResponse(data: string): AxiosResponse<string> {
  return { data, status: 200, statusText: 'OK', headers: {}, config: {} as never };
}

beforeEach(() => {
  mockAxios.get.mockReset();
});

describe('StationService', () => {
  describe('createInstance', () => {
    it('returns a StationService instance', () => {
      const instance = StationService.createInstance(mockAxios);

      expect(instance).toBeInstanceOf(StationService);
    });
  });

  describe('findStations', () => {
    it('returns Station array when API responds with station data', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(stationXmlFixture));

      const result = await service.findStations('Hamburg');

      expect(result).toHaveLength(2);
    });

    it('calls the correct endpoint with encoded pattern', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(stationXmlFixture));

      await service.findStations('Hamburg Hbf');

      expect(mockAxios.get).toHaveBeenCalledWith('/station/Hamburg%20Hbf');
    });

    it('returns undefined when API returns no stations', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(emptyStationXmlFixture));

      const result = await service.findStations('Unknown');

      expect(result).toBeUndefined();
    });
  });

  describe('findStationsOrFail', () => {
    it('returns Station array when stations are found', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(stationXmlFixture));

      const result = await service.findStationsOrFail('Hamburg');

      expect(result).toHaveLength(2);
    });

    it('throws when no stations are found', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(emptyStationXmlFixture));

      await expect(service.findStationsOrFail('Unknown')).rejects.toThrow(
        'No stations found matching: "Unknown"',
      );
    });
  });
});
