import { XMLParser } from 'fast-xml-parser';
import type { Station } from './station.types';

type RawStation = {
  name: string;
  eva: string;
  ds100: string;
  db: string;
};

type StationsXml = {
  stations?: { station?: RawStation[] } | '';
};

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
  isArray: (tagName: string): boolean => tagName === 'station',
});

export class StationMapper {
  public static fromXml(xml: string): Station[] {
    const parsed = parser.parse(xml) as StationsXml;
    if (parsed.stations === '' || parsed.stations === undefined) {
      return [];
    }
    const stations = parsed.stations.station ?? [];
    return stations.map((s) => StationMapper.fromRaw(s));
  }

  private static fromRaw(raw: RawStation): Station {
    return {
      evaNo: raw.eva,
      name: raw.name,
      ds100: raw.ds100,
      db: raw.db === 'true',
    };
  }
}
