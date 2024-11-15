import React, { useEffect, useRef } from 'react';
import { Marker, Popup } from 'react-leaflet';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import { useMapStore } from '@/stores/map.store';
import HallazgoCardContent from './HallazgoCardContent';
import ErrorBoundary from '../ErrorBoundary';
import { getMarkerIcon } from './utils/marker.utils';

interface HallazgoMarkerProps {
  hallazgo: Hallazgo;
}

const HallazgoMarker: React.FC<HallazgoMarkerProps> = ({ hallazgo }) => {
  const setMarkerRef = useMapStore((state) => state.setMarkerRef);
  const isDraggingEnabled = useMapStore((state) => state.isDraggingEnabled);
  const markerRef = useRef<L.Marker | null>(null);
  
  useEffect(() => {
    console.log("useEffect en HallazgoMarker", hallazgo.id);
    if (markerRef.current) {
      setMarkerRef(hallazgo.id, markerRef.current);
      console.log(`Cambiar icono de ${hallazgo.id}: ${hallazgo.estado_gestion}`);
      markerRef.current.setIcon(getMarkerIcon(hallazgo.estado_gestion));
    }
    return () => {
      setMarkerRef(hallazgo.id, null);
    };
  }, [hallazgo.id, setMarkerRef]);

  if (!hallazgo.geolocation) return null;

  const handleMouseOver = () => {
    ;(window as any).disableMapTracking();
    console.log("isDraggable.current", isDraggingEnabled(hallazgo.id));
    if(!isDraggingEnabled(hallazgo.id)) {
      markerRef.current?.dragging?.disable();
    } else {
      markerRef.current?.dragging?.enable();
    }
  };

  const handleMouseOut = () => {
    ;(window as any).enableMapTracking();
  };

  //console.log(`hallazgo.estado_gestion ${hallazgo.id}: ${hallazgo.estado_gestion}`);

  return (
    <Marker
      ref={markerRef}
      position={[hallazgo.geolocation.latitude, hallazgo.geolocation.longitude]}
      icon={getMarkerIcon(hallazgo.estado_gestion)}
      riseOnHover={true}
      draggable={false}
      eventHandlers={{
        mouseover: handleMouseOver,
        mouseout: handleMouseOut
      }}
    >
      <ErrorBoundary fallback={<div>Error al cargar el contenido del hallazgo</div>}>
        <Popup>
          <HallazgoCardContent hallazgo={hallazgo} showMapButton={false} />
        </Popup>
      </ErrorBoundary>
    </Marker>
  );
};

export default HallazgoMarker;
