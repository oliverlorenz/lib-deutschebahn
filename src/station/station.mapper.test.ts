import { StationMapper } from './station.mapper';
import { emptyStationXmlFixture, mockStation, stationXmlFixture } from './station.mocks';

describe('StationMapper', () => {
  describe('fromXml', () => {
    it('maps a valid XML response to Station array', () => {
      const result = StationMapper.fromXml(stationXmlFixture);

      expect(result).toHaveLength(2);
      expect(result[0]).toEqual(mockStation);
    });

    it('maps db attribute string "true" to boolean true', () => {
      const result = StationMapper.fromXml(stationXmlFixture);

      expect(result[0]?.db).toBe(true);
    });

    it('returns empty array for empty stations XML', () => {
      const result = StationMapper.fromXml(emptyStationXmlFixture);

      expect(result).toEqual([]);
    });

    it('maps evaNo from eva attribute', () => {
      const result = StationMapper.fromXml(stationXmlFixture);

      expect(result[0]?.evaNo).toBe('8002549');
    });

    it('maps db attribute string "false" to boolean false', () => {
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<stations>
  <station name="Test Bf" eva="9999999" ds100="XYZ" db="false" creationts="0"/>
</stations>`;

      const result = StationMapper.fromXml(xml);

      expect(result[0]?.db).toBe(false);
    });

    it('returns empty array when stations element is absent', () => {
      const xml = `<?xml version="1.0" encoding="UTF-8"?><stations/>`;

      const result = StationMapper.fromXml(xml);

      expect(result).toEqual([]);
    });
  });
});
