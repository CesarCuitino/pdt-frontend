import React from 'react';
import { TileLayer } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import { Hallazgo, Geolocation } from '@/modules/hallazgo/domain/Hallazgo';
import LocationMarker from '@/presentation/components/LocationMarker';
import HallazgoMarker from '@/presentation/components/hallazgos/HallazgoMarker';

interface MapContentProps {
  authUserGeolocation: Geolocation;
  filteredHallazgos: Hallazgo[];
  setFilteredHallazgos: React.Dispatch<React.SetStateAction<Hallazgo[]>>;
}

export const urlTemplate = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

const MapContent: React.FC<MapContentProps> = ({ authUserGeolocation, filteredHallazgos, setFilteredHallazgos }) => {
  return (
    <>
      <TileLayer url={urlTemplate}/>
      <LocationMarker geolocation={authUserGeolocation} />
      <MarkerClusterGroup>
        {filteredHallazgos.map((hallazgo, idx) => (
          <HallazgoMarker
            key={idx}
            hallazgo={hallazgo}
            setFilteredHallazgos={setFilteredHallazgos}
          />
        ))}
      </MarkerClusterGroup>
    </>
  );
};

export default MapContent;