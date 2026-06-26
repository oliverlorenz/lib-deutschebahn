import { mock } from 'jest-mock-extended';
import type { StationService } from './station.service';
import type { Station } from './station.types';

export const mockStationService = mock<StationService>();

export const mockStation: Station = {
  evaNo: '8002549',
  name: 'Hamburg Hbf',
  ds100: 'AH',
  db: true,
};

export const stationXmlFixture = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<stations>
  <station name="Hamburg Hbf" eva="8002549" ds100="AH" db="true" creationts="681382"/>
  <station name="Hamburg Altona" eva="8000157" ds100="AKH" db="true" creationts="681382"/>
</stations>`;

export const emptyStationXmlFixture = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<stations/>`;
