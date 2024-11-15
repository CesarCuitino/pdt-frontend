import React from 'react';
import { TileLayer } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import LocationMarker from '@/presentation/components/LocationMarker';
import HallazgoMarker from '@/presentation/components/hallazgos/HallazgoMarker';
//import RoutingMachine from './RoutingMachine';

interface MapContentProps {
  filteredHallazgos: Hallazgo[];
}

export const urlTemplate = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

const MapContent: React.FC<MapContentProps> = ({ filteredHallazgos }) => {
  
  return (
    <>
      <TileLayer url={urlTemplate}/>
      <LocationMarker />
      {/*<RoutingMachine waypoints={[]} />*/}
      <MarkerClusterGroup>
        {filteredHallazgos.map((hallazgo, idx) => (
          <HallazgoMarker
            key={idx}
            hallazgo={hallazgo}
          />
        ))}
      </MarkerClusterGroup>
    </>
  );
};

export default MapContent;