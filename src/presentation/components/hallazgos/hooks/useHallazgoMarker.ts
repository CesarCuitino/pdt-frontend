import L from 'leaflet';
import { useMapStore } from '@/stores/map.store';
import { useCallback } from 'react';
import markerIcon1 from '@/assets/marker-icon-01.png';
import markerIcon2 from '@/assets/marker-icon-02.png';

export const useHallazgoMarker = (hallazgoId: string) => {
  const { markerRefs, setDragging, isDraggingEnabled } = useMapStore();
  const marker = markerRefs.get(hallazgoId);

  const updateMarkerIcon = useCallback((marker: L.Marker, isDragging: boolean) => {
    const newIcon = L.icon({
      iconUrl: isDragging ? markerIcon2 : markerIcon1,
      iconSize: [30, 30]
    });
    marker.setIcon(newIcon);
    if (isDragging) {
      marker.dragging?.enable();
    } else {
      marker.dragging?.disable();
    }
  }, []);

  return { marker, setDragging, isDraggingEnabled, updateMarkerIcon };
};