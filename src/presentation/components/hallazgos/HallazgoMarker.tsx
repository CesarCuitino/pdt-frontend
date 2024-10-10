import React, { useEffect, useRef } from 'react';
import { Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import markerIcon from '@/assets/marker-icon-01.png';
import { useMapStore } from '@/stores/map.store';
import HallazgoCardContent from './HallazgoCardContent';

interface HallazgoMarkerProps {
  hallazgo: Hallazgo;
  setFilteredHallazgos: React.Dispatch<React.SetStateAction<Hallazgo[]>>;
}

const customIcon = new Icon({
  iconUrl: markerIcon,
  iconSize: [30, 30],
});

const HallazgoMarker: React.FC<HallazgoMarkerProps> = ({ hallazgo }) => {
 
  const { setMarkerRef, isDraggingEnabled } = useMapStore();
  const markerRef = useRef(null);
  useEffect(() => {
    if (markerRef.current) {
      setMarkerRef(hallazgo.id, markerRef.current);
    }
    // Limpieza al desmontar el componente
    return () => {
      setMarkerRef(hallazgo.id, null);
    };
  }, [hallazgo.id, setMarkerRef]);
  
  if (!hallazgo.geolocation) return null;
  return (
    <Marker
      ref={markerRef}
      position={[hallazgo.geolocation.latitude, hallazgo.geolocation.longitude]}
      icon={customIcon}
      draggable={isDraggingEnabled(hallazgo.id)}
      /*eventHandlers={{
        dragend: (e) => {
          const marker = e.target;
          const position = marker.getLatLng();
          console.log(`Marker ${hallazgo.id} moved to:`, position);
          // Aquí puedes agregar lógica para actualizar la posición del hallazgo en el backend
        },
      }}*/
    >
      <Popup>
        <HallazgoCardContent hallazgo={hallazgo} showMapButton={false} />
      </Popup>
    </Marker>
  );
};

export default HallazgoMarker;