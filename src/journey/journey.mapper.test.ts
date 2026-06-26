import { JourneyMapper } from './journey.mapper';
import { rawJourneyFixture, rawJourneysResultFixture } from './journey.mocks';

describe('JourneyMapper', () => {
  describe('fromRawJourneys', () => {
    it('maps a raw journeys array to JourneyConnection array', () => {
      const result = JourneyMapper.fromRawJourneys(rawJourneysResultFixture.journeys);

      expect(result).toHaveLength(1);
    });

    it('returns empty array when input is empty', () => {
      const result = JourneyMapper.fromRawJourneys([]);

      expect(result).toEqual([]);
    });

    it('maps refreshToken from raw journey', () => {
      const result = JourneyMapper.fromRawJourneys([rawJourneyFixture]);

      expect(result[0]?.refreshToken).toBe('T$A=1@O=Hamburg Hbf@');
    });

    it('maps origin stop id and name', () => {
      const result = JourneyMapper.fromRawJourneys([rawJourneyFixture]);

      expect(result[0]?.legs[0]?.origin).toEqual({
        id: '8002549',
        name: 'Hamburg Hbf',
      });
    });

    it('maps destination stop id and name', () => {
      const result = JourneyMapper.fromRawJourneys([rawJourneyFixture]);

      expect(result[0]?.legs[0]?.destination).toEqual({
        id: '8000261',
        name: 'München Hbf',
      });
    });

    it('maps plannedDeparture ISO string to Date', () => {
      const result = JourneyMapper.fromRawJourneys([rawJourneyFixture]);

      expect(result[0]?.legs[0]?.plannedDeparture).toEqual(new Date('2023-12-01T12:00:00+01:00'));
    });

    it('maps actualDeparture when departure differs from plannedDeparture', () => {
      const result = JourneyMapper.fromRawJourneys([rawJourneyFixture]);

      expect(result[0]?.legs[0]?.actualDeparture).toEqual(new Date('2023-12-01T12:05:00+01:00'));
    });

    it('sets actualDeparture to undefined when departure is absent', () => {
      const legWithoutActual = {
        ...rawJourneyFixture.legs[0]!,
        departure: undefined,
      };
      const result = JourneyMapper.fromRawJourneys([
        { ...rawJourneyFixture, legs: [legWithoutActual] },
      ]);

      expect(result[0]?.legs[0]?.actualDeparture).toBeUndefined();
    });

    it('maps plannedArrival ISO string to Date', () => {
      const result = JourneyMapper.fromRawJourneys([rawJourneyFixture]);

      expect(result[0]?.legs[0]?.plannedArrival).toEqual(new Date('2023-12-01T17:30:00+01:00'));
    });

    it('maps actualArrival when arrival is present', () => {
      const result = JourneyMapper.fromRawJourneys([rawJourneyFixture]);

      expect(result[0]?.legs[0]?.actualArrival).toEqual(new Date('2023-12-01T17:35:00+01:00'));
    });

    it('maps line id, name and product', () => {
      const result = JourneyMapper.fromRawJourneys([rawJourneyFixture]);

      expect(result[0]?.legs[0]?.line).toEqual({
        id: 'ice-79',
        name: 'ICE 79',
        product: 'nationalExpress',
      });
    });

    it('sets line to undefined when absent on leg', () => {
      const legWithoutLine = {
        ...rawJourneyFixture.legs[0]!,
        line: undefined,
      };
      const result = JourneyMapper.fromRawJourneys([
        { ...rawJourneyFixture, legs: [legWithoutLine] },
      ]);

      expect(result[0]?.legs[0]?.line).toBeUndefined();
    });

    it('maps isCancelled from cancelled flag', () => {
      const result = JourneyMapper.fromRawJourneys([rawJourneyFixture]);

      expect(result[0]?.legs[0]?.isCancelled).toBe(false);
    });

    it('maps isCancelled to true when cancelled is true', () => {
      const cancelledLeg = {
        ...rawJourneyFixture.legs[0]!,
        cancelled: true,
      };
      const result = JourneyMapper.fromRawJourneys([
        { ...rawJourneyFixture, legs: [cancelledLeg] },
      ]);

      expect(result[0]?.legs[0]?.isCancelled).toBe(true);
    });

    it('maps isWalking from walking flag', () => {
      const result = JourneyMapper.fromRawJourneys([rawJourneyFixture]);

      expect(result[0]?.legs[0]?.isWalking).toBe(false);
    });

    it('maps isWalking to true when walking is true', () => {
      const walkingLeg = {
        ...rawJourneyFixture.legs[0]!,
        walking: true,
      };
      const result = JourneyMapper.fromRawJourneys([{ ...rawJourneyFixture, legs: [walkingLeg] }]);

      expect(result[0]?.legs[0]?.isWalking).toBe(true);
    });

    it('defaults isCancelled to false when cancelled is absent', () => {
      const legWithoutCancelled = { ...rawJourneyFixture.legs[0]! };
      delete legWithoutCancelled.cancelled;
      const result = JourneyMapper.fromRawJourneys([
        { ...rawJourneyFixture, legs: [legWithoutCancelled] },
      ]);

      expect(result[0]?.legs[0]?.isCancelled).toBe(false);
    });
  });
});
