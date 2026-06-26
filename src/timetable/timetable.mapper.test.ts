import { TimetableMapper } from './timetable.mapper';
import {
  changesXmlFixture,
  emptyTimetableXmlFixture,
  mockTimetableChange,
  mockTimetableStop,
  planXmlFixture,
} from './timetable.mocks';

const noAttributesTimetableXml = `<?xml version="1.0" encoding="UTF-8"?><timetable/>`;

const stopWithoutTrainLineXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<timetable station="Hamburg Hbf" eva="8002549">
  <s id="orphan-stop-1" eva="8002549">
    <dp pt="2312011200" pp="3"/>
  </s>
</timetable>`;

const stopEventWithoutTimeXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<timetable station="Hamburg Hbf" eva="8002549">
  <s id="no-time-stop-1" eva="8002549">
    <tl f="N" t="p" o="80" c="ICE" n="999"/>
    <ar pp="3"/>
    <dp pp="3"/>
  </s>
</timetable>`;

describe('TimetableMapper', () => {
  describe('planFromXml', () => {
    it('maps a valid plan XML to TimetableStop array', () => {
      const result = TimetableMapper.planFromXml(planXmlFixture);

      expect(result).toHaveLength(1);
      expect(result[0]?.id).toBe(mockTimetableStop.id);
      expect(result[0]?.trainInfo).toEqual(mockTimetableStop.trainInfo);
    });

    it('maps departure planned time correctly', () => {
      const result = TimetableMapper.planFromXml(planXmlFixture);

      expect(result[0]?.departure?.plannedTime).toEqual(new Date(2023, 11, 1, 12, 0, 0, 0));
    });

    it('maps arrival planned time correctly', () => {
      const result = TimetableMapper.planFromXml(planXmlFixture);

      expect(result[0]?.arrival?.plannedTime).toEqual(new Date(2023, 11, 1, 11, 54, 0, 0));
    });

    it('splits ppth into plannedPath array', () => {
      const result = TimetableMapper.planFromXml(planXmlFixture);

      expect(result[0]?.arrival?.plannedPath).toEqual(['Berlin Hbf', 'Hannover Hbf']);
    });

    it('returns empty array for empty timetable XML', () => {
      const result = TimetableMapper.planFromXml(emptyTimetableXmlFixture);

      expect(result).toEqual([]);
    });

    it('returns empty array for timetable XML with no attributes', () => {
      const result = TimetableMapper.planFromXml(noAttributesTimetableXml);

      expect(result).toEqual([]);
    });

    it('skips stops that have no tl element', () => {
      const result = TimetableMapper.planFromXml(stopWithoutTrainLineXml);

      expect(result).toEqual([]);
    });

    it('returns undefined arrival and departure when stop events have no planned time', () => {
      const result = TimetableMapper.planFromXml(stopEventWithoutTimeXml);

      expect(result[0]?.arrival).toBeUndefined();
      expect(result[0]?.departure).toBeUndefined();
    });
  });

  describe('changesFromXml', () => {
    it('maps a valid changes XML to TimetableChange array', () => {
      const result = TimetableMapper.changesFromXml(changesXmlFixture);

      expect(result).toHaveLength(1);
      expect(result[0]?.id).toBe(mockTimetableChange.id);
    });

    it('maps changed departure time correctly', () => {
      const result = TimetableMapper.changesFromXml(changesXmlFixture);

      expect(result[0]?.departure?.changedTime).toEqual(new Date(2023, 11, 1, 12, 15, 0, 0));
    });

    it('maps changed platform correctly', () => {
      const result = TimetableMapper.changesFromXml(changesXmlFixture);

      expect(result[0]?.departure?.changedPlatform).toBe('4');
    });

    it('maps status correctly', () => {
      const result = TimetableMapper.changesFromXml(changesXmlFixture);

      expect(result[0]?.departure?.status).toBe('d');
    });

    it('returns empty array for empty timetable XML', () => {
      const result = TimetableMapper.changesFromXml(emptyTimetableXmlFixture);

      expect(result).toEqual([]);
    });

    it('returns empty array for timetable XML with no attributes', () => {
      const result = TimetableMapper.changesFromXml(noAttributesTimetableXml);

      expect(result).toEqual([]);
    });
  });

  describe('mergePlanAndChanges', () => {
    it('merges plan and changes into Departure array', () => {
      const plan = TimetableMapper.planFromXml(planXmlFixture);
      const changes = TimetableMapper.changesFromXml(changesXmlFixture);

      const result = TimetableMapper.mergePlanAndChanges(plan, changes);

      expect(result).toHaveLength(1);
      expect(result[0]?.plannedPlatform).toBe('3');
      expect(result[0]?.actualPlatform).toBe('4');
    });

    it('sets actualDeparture from changed time', () => {
      const plan = TimetableMapper.planFromXml(planXmlFixture);
      const changes = TimetableMapper.changesFromXml(changesXmlFixture);

      const result = TimetableMapper.mergePlanAndChanges(plan, changes);

      expect(result[0]?.actualDeparture).toEqual(new Date(2023, 11, 1, 12, 15, 0, 0));
    });

    it('marks departure as not cancelled when status is "d"', () => {
      const plan = TimetableMapper.planFromXml(planXmlFixture);
      const changes = TimetableMapper.changesFromXml(changesXmlFixture);

      const result = TimetableMapper.mergePlanAndChanges(plan, changes);

      expect(result[0]?.isCancelled).toBe(false);
    });

    it('marks departure as cancelled when change status is "c"', () => {
      const plan = TimetableMapper.planFromXml(planXmlFixture);
      const cancelledChanges: (typeof mockTimetableChange)[] = [
        {
          id: '-1234567890-2312011200-1',
          departure: { status: 'c' },
        },
      ];

      const result = TimetableMapper.mergePlanAndChanges(plan, cancelledChanges);

      expect(result[0]?.isCancelled).toBe(true);
    });

    it('excludes stops without a departure', () => {
      const arrivalOnlyPlan = [
        {
          ...mockTimetableStop,
          departure: undefined,
        },
      ];

      const result = TimetableMapper.mergePlanAndChanges(arrivalOnlyPlan, []);

      expect(result).toHaveLength(0);
    });

    it('uses planned values when no change exists for a stop', () => {
      const plan = TimetableMapper.planFromXml(planXmlFixture);

      const result = TimetableMapper.mergePlanAndChanges(plan, []);

      expect(result[0]?.actualDeparture).toBeUndefined();
      expect(result[0]?.actualPlatform).toBeUndefined();
    });
  });
});
