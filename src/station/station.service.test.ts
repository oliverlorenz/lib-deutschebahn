import { mock } from 'jest-mock-extended';
import type { VendoClient } from '../journey';
import { StationService } from './station.service';
import { poiLocationFixture, rawLocationsFixture } from './station.mocks';

const mockClient = mock<VendoClient>();
const service = new StationService(mockClient);

beforeEach(() => {
  mockClient.locations.mockReset();
});

describe('StationService', () => {
  describe('createInstance', () => {
    it('returns a StationService instance', () => {
      const instance = StationService.createInstance(mockClient);

      expect(instance).toBeInstanceOf(StationService);
    });
  });

  describe('findStations', () => {
    it('returns Station array when stops are found', async () => {
      mockClient.locations.mockResolvedValue(rawLocationsFixture);

      const result = await service.findStations('Hamburg');

      expect(result).toHaveLength(2);
    });

    it('passes query and stops:true to the client', async () => {
      mockClient.locations.mockResolvedValue(rawLocationsFixture);

      await service.findStations('Hamburg');

      expect(mockClient.locations).toHaveBeenCalledWith('Hamburg', { stops: true });
    });

    it('merges additional options with stops:true', async () => {
      mockClient.locations.mockResolvedValue(rawLocationsFixture);

      await service.findStations('Hamburg', { results: 3 });

      expect(mockClient.locations).toHaveBeenCalledWith('Hamburg', { results: 3, stops: true });
    });

    it('filters out non-stop locations', async () => {
      mockClient.locations.mockResolvedValue([poiLocationFixture]);

      const result = await service.findStations('Berlin');

      expect(result).toBeUndefined();
    });

    it('returns undefined when no stops match', async () => {
      mockClient.locations.mockResolvedValue([]);

      const result = await service.findStations('Unknown');

      expect(result).toBeUndefined();
    });
  });

  describe('findStationsOrFail', () => {
    it('returns Station array when stops are found', async () => {
      mockClient.locations.mockResolvedValue(rawLocationsFixture);

      const result = await service.findStationsOrFail('Hamburg');

      expect(result).toHaveLength(2);
    });

    it('throws when no stations are found', async () => {
      mockClient.locations.mockResolvedValue([]);

      await expect(service.findStationsOrFail('Unknown')).rejects.toThrow(
        'No stations found matching: "Unknown"',
      );
    });
  });
});
