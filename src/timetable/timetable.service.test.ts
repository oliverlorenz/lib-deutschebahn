import { mock } from 'jest-mock-extended';
import type { AxiosInstance, AxiosResponse } from 'axios';
import { TimetableService } from './timetable.service';
import { changesXmlFixture, emptyTimetableXmlFixture, planXmlFixture } from './timetable.mocks';

const mockAxios = mock<AxiosInstance>();

const service = new TimetableService(mockAxios);

function makeResponse(data: string): AxiosResponse<string> {
  return { data, status: 200, statusText: 'OK', headers: {}, config: {} as never };
}

beforeEach(() => {
  mockAxios.get.mockReset();
});

describe('TimetableService', () => {
  describe('createInstance', () => {
    it('returns a TimetableService instance', () => {
      const instance = TimetableService.createInstance(mockAxios);

      expect(instance).toBeInstanceOf(TimetableService);
    });
  });

  describe('getPlan', () => {
    it('returns TimetableStop array when plan data is available', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(planXmlFixture));

      const result = await service.getPlan('8002549', '231201', '12');

      expect(result).toHaveLength(1);
    });

    it('calls the correct endpoint', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(planXmlFixture));

      await service.getPlan('8002549', '231201', '12');

      expect(mockAxios.get).toHaveBeenCalledWith('/plan/8002549/231201/12');
    });

    it('returns undefined when plan has no stops', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(emptyTimetableXmlFixture));

      const result = await service.getPlan('8002549', '231201', '12');

      expect(result).toBeUndefined();
    });
  });

  describe('getPlanOrFail', () => {
    it('returns stops when plan is available', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(planXmlFixture));

      const result = await service.getPlanOrFail('8002549', '231201', '12');

      expect(result).toHaveLength(1);
    });

    it('throws when plan has no stops', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(emptyTimetableXmlFixture));

      await expect(service.getPlanOrFail('8002549', '231201', '12')).rejects.toThrow(
        'No timetable plan found',
      );
    });
  });

  describe('getFullChanges', () => {
    it('returns TimetableChange array when changes are available', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(changesXmlFixture));

      const result = await service.getFullChanges('8002549');

      expect(result).toHaveLength(1);
    });

    it('calls the correct endpoint', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(changesXmlFixture));

      await service.getFullChanges('8002549');

      expect(mockAxios.get).toHaveBeenCalledWith('/fchg/8002549');
    });

    it('returns undefined when no changes exist', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(emptyTimetableXmlFixture));

      const result = await service.getFullChanges('8002549');

      expect(result).toBeUndefined();
    });
  });

  describe('getFullChangesOrFail', () => {
    it('returns changes when they exist', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(changesXmlFixture));

      const result = await service.getFullChangesOrFail('8002549');

      expect(result).toHaveLength(1);
    });

    it('throws when no changes exist', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(emptyTimetableXmlFixture));

      await expect(service.getFullChangesOrFail('8002549')).rejects.toThrow(
        'No full changes found',
      );
    });
  });

  describe('getRecentChanges', () => {
    it('returns TimetableChange array when recent changes are available', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(changesXmlFixture));

      const result = await service.getRecentChanges('8002549');

      expect(result).toHaveLength(1);
    });

    it('calls the correct endpoint', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(changesXmlFixture));

      await service.getRecentChanges('8002549');

      expect(mockAxios.get).toHaveBeenCalledWith('/rchg/8002549');
    });

    it('returns undefined when no recent changes exist', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(emptyTimetableXmlFixture));

      const result = await service.getRecentChanges('8002549');

      expect(result).toBeUndefined();
    });
  });

  describe('getRecentChangesOrFail', () => {
    it('returns changes when they exist', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(changesXmlFixture));

      const result = await service.getRecentChangesOrFail('8002549');

      expect(result).toHaveLength(1);
    });

    it('throws when no recent changes exist', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(emptyTimetableXmlFixture));

      await expect(service.getRecentChangesOrFail('8002549')).rejects.toThrow(
        'No recent changes found',
      );
    });
  });

  describe('getDepartures', () => {
    it('merges plan and changes into Departure array', async () => {
      mockAxios.get
        .mockResolvedValueOnce(makeResponse(planXmlFixture))
        .mockResolvedValueOnce(makeResponse(changesXmlFixture));

      const result = await service.getDepartures('8002549', '231201', '12');

      expect(result).toHaveLength(1);
      expect(result?.[0]?.actualPlatform).toBe('4');
    });

    it('returns undefined when plan has no stops', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(emptyTimetableXmlFixture));

      const result = await service.getDepartures('8002549', '231201', '12');

      expect(result).toBeUndefined();
    });

    it('returns departures with planned values when no changes exist', async () => {
      mockAxios.get
        .mockResolvedValueOnce(makeResponse(planXmlFixture))
        .mockResolvedValueOnce(makeResponse(emptyTimetableXmlFixture));

      const result = await service.getDepartures('8002549', '231201', '12');

      expect(result).toHaveLength(1);
      expect(result?.[0]?.actualPlatform).toBeUndefined();
    });
  });

  describe('getDeparturesOrFail', () => {
    it('returns departures when plan and changes exist', async () => {
      mockAxios.get
        .mockResolvedValueOnce(makeResponse(planXmlFixture))
        .mockResolvedValueOnce(makeResponse(changesXmlFixture));

      const result = await service.getDeparturesOrFail('8002549', '231201', '12');

      expect(result).toHaveLength(1);
    });

    it('throws when plan has no stops', async () => {
      mockAxios.get.mockResolvedValue(makeResponse(emptyTimetableXmlFixture));

      await expect(service.getDeparturesOrFail('8002549', '231201', '12')).rejects.toThrow(
        'No departures found',
      );
    });
  });
});
