import { DepartureMapper } from './departure.mapper';
import {
  cancelledDepartureFixture,
  rawDepartureFixture,
  rawDeparturesResultFixture,
} from './departure.mocks';

describe('DepartureMapper', () => {
  describe('fromRawDepartures', () => {
    it('maps raw departures array to Departure array', () => {
      const result = DepartureMapper.fromRawDepartures(rawDeparturesResultFixture.departures);

      expect(result).toHaveLength(1);
    });

    it('returns empty array when input is empty', () => {
      const result = DepartureMapper.fromRawDepartures([]);

      expect(result).toEqual([]);
    });

    it('maps tripId to id', () => {
      const result = DepartureMapper.fromRawDepartures([rawDepartureFixture]);

      expect(result[0]?.id).toBe('1|31431|28|86|17122017');
    });

    it('maps direction', () => {
      const result = DepartureMapper.fromRawDepartures([rawDepartureFixture]);

      expect(result[0]?.direction).toBe('Hamburg-Altona');
    });

    it('maps plannedWhen ISO string to Date', () => {
      const result = DepartureMapper.fromRawDepartures([rawDepartureFixture]);

      expect(result[0]?.plannedWhen).toEqual(new Date('2023-12-01T12:00:00+01:00'));
    });

    it('maps actualWhen when when is not null', () => {
      const result = DepartureMapper.fromRawDepartures([rawDepartureFixture]);

      expect(result[0]?.actualWhen).toEqual(new Date('2023-12-01T12:05:00+01:00'));
    });

    it('sets actualWhen to undefined when when is null', () => {
      const result = DepartureMapper.fromRawDepartures([cancelledDepartureFixture]);

      expect(result[0]?.actualWhen).toBeUndefined();
    });

    it('maps plannedPlatform', () => {
      const result = DepartureMapper.fromRawDepartures([rawDepartureFixture]);

      expect(result[0]?.plannedPlatform).toBe('7');
    });

    it('sets plannedPlatform to undefined when null', () => {
      const noPlatformDeparture = { ...rawDepartureFixture, plannedPlatform: null };

      const result = DepartureMapper.fromRawDepartures([noPlatformDeparture]);

      expect(result[0]?.plannedPlatform).toBeUndefined();
    });

    it('maps actualPlatform from platform field', () => {
      const result = DepartureMapper.fromRawDepartures([rawDepartureFixture]);

      expect(result[0]?.actualPlatform).toBe('7');
    });

    it('sets actualPlatform to undefined when platform is null', () => {
      const result = DepartureMapper.fromRawDepartures([cancelledDepartureFixture]);

      expect(result[0]?.actualPlatform).toBeUndefined();
    });

    it('maps isCancelled to false when not cancelled', () => {
      const result = DepartureMapper.fromRawDepartures([rawDepartureFixture]);

      expect(result[0]?.isCancelled).toBe(false);
    });

    it('maps isCancelled to true when cancelled', () => {
      const result = DepartureMapper.fromRawDepartures([cancelledDepartureFixture]);

      expect(result[0]?.isCancelled).toBe(true);
    });

    it('defaults isCancelled to false when cancelled is absent', () => {
      const { cancelled: _cancelled, ...departureWithoutCancelled } = rawDepartureFixture;

      const result = DepartureMapper.fromRawDepartures([departureWithoutCancelled]);

      expect(result[0]?.isCancelled).toBe(false);
    });

    it('maps line id, name and product', () => {
      const result = DepartureMapper.fromRawDepartures([rawDepartureFixture]);

      expect(result[0]?.line).toEqual({ id: 'ice-79', name: 'ICE 79', product: 'nationalExpress' });
    });

    it('sets line to undefined when absent', () => {
      const { line: _line, ...departureWithoutLine } = rawDepartureFixture;

      const result = DepartureMapper.fromRawDepartures([departureWithoutLine]);

      expect(result[0]?.line).toBeUndefined();
    });
  });
});
