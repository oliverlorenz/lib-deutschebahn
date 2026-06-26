import { mock } from 'jest-mock-extended';
import type { VendoClient } from './journey.types';
import { JourneyService } from './journey.service';
import { emptyJourneysResultFixture, rawJourneysResultFixture } from './journey.mocks';

const mockClient = mock<VendoClient>();
const service = new JourneyService(mockClient);

beforeEach(() => {
  mockClient.journeys.mockReset();
});

describe('JourneyService', () => {
  describe('createInstance', () => {
    it('returns a JourneyService instance', () => {
      const instance = JourneyService.createInstance(mockClient);

      expect(instance).toBeInstanceOf(JourneyService);
    });
  });

  describe('searchJourneys', () => {
    it('returns JourneyConnection array when journeys are found', async () => {
      mockClient.journeys.mockResolvedValue(rawJourneysResultFixture);

      const result = await service.searchJourneys('8002549', '8000261');

      expect(result).toHaveLength(1);
    });

    it('passes from, to and options to the client', async () => {
      mockClient.journeys.mockResolvedValue(rawJourneysResultFixture);
      const options = { results: 3 };

      await service.searchJourneys('8002549', '8000261', options);

      expect(mockClient.journeys).toHaveBeenCalledWith('8002549', '8000261', options);
    });

    it('returns undefined when no journeys are found', async () => {
      mockClient.journeys.mockResolvedValue(emptyJourneysResultFixture);

      const result = await service.searchJourneys('8002549', '8000261');

      expect(result).toBeUndefined();
    });

    it('returns undefined when options are not provided', async () => {
      mockClient.journeys.mockResolvedValue(emptyJourneysResultFixture);

      const result = await service.searchJourneys('8002549', '8000261');

      expect(result).toBeUndefined();
    });
  });

  describe('searchJourneysOrFail', () => {
    it('returns JourneyConnection array when journeys are found', async () => {
      mockClient.journeys.mockResolvedValue(rawJourneysResultFixture);

      const result = await service.searchJourneysOrFail('8002549', '8000261');

      expect(result).toHaveLength(1);
    });

    it('throws when no journeys are found', async () => {
      mockClient.journeys.mockResolvedValue(emptyJourneysResultFixture);

      await expect(service.searchJourneysOrFail('8002549', '8000261')).rejects.toThrow(
        'No journeys found from "8002549" to "8000261"',
      );
    });
  });
});
