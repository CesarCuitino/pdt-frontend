import React from 'react';
import { Marker, Popup, useMap } from 'react-leaflet';
import { Geolocation } from '@/modules/hallazgo/domain/Hallazgo';

interface LocationMarkerProps {
  geolocation: Geolocation;
}

const LocationMarker: React.FC<LocationMarkerProps> = ({ geolocation }) => {
  const map = useMap();
  if (!geolocation) return null;
  
  map.flyTo([geolocation.latitude, geolocation.longitude], 16);
  return (
    <Marker position={[geolocation.latitude, geolocation.longitude]}>
      <Popup>Usted está aquí</Popup>
    </Marker>
  );
};

export default LocationMarker;