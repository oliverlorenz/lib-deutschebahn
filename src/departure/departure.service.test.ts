import { mock } from 'jest-mock-extended';
import type { VendoClient } from '../journey';
import { DepartureService } from './departure.service';
import { emptyDeparturesResultFixture, rawDeparturesResultFixture } from './departure.mocks';

const mockClient = mock<VendoClient>();
const service = new DepartureService(mockClient);

beforeEach(() => {
  mockClient.departures.mockReset();
});

describe('DepartureService', () => {
  describe('createInstance', () => {
    it('returns a DepartureService instance', () => {
      const instance = DepartureService.createInstance(mockClient);

      expect(instance).toBeInstanceOf(DepartureService);
    });
  });

  describe('getDepartures', () => {
    it('returns Departure array when departures are found', async () => {
      mockClient.departures.mockResolvedValue(rawDeparturesResultFixture);

      const result = await service.getDepartures('8002549');

      expect(result).toHaveLength(1);
    });

    it('passes stationId and options to the client', async () => {
      mockClient.departures.mockResolvedValue(rawDeparturesResultFixture);
      const options = { results: 10 };

      await service.getDepartures('8002549', options);

      expect(mockClient.departures).toHaveBeenCalledWith('8002549', options);
    });

    it('returns undefined when no departures are found', async () => {
      mockClient.departures.mockResolvedValue(emptyDeparturesResultFixture);

      const result = await service.getDepartures('8002549');

      expect(result).toBeUndefined();
    });
  });

  describe('getDeparturesOrFail', () => {
    it('returns Departure array when departures are found', async () => {
      mockClient.departures.mockResolvedValue(rawDeparturesResultFixture);

      const result = await service.getDeparturesOrFail('8002549');

      expect(result).toHaveLength(1);
    });

    it('throws when no departures are found', async () => {
      mockClient.departures.mockResolvedValue(emptyDeparturesResultFixture);

      await expect(service.getDeparturesOrFail('8002549')).rejects.toThrow(
        'No departures found for station "8002549"',
      );
    });
  });
});
