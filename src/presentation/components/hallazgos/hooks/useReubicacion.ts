import { useDrawerStore } from '@/stores/drawer.store';
import { useMapStore } from '@/stores/map.store';
import { useMemo, useCallback } from 'react';
import L from 'leaflet';
import { HallazgoService } from '@/services';
import { DrawersEnum } from '@/stores/drawer.store';

export const useReubicacion = (marker: L.Marker | undefined, currentBottomHallazgo: any, map: L.Map, updateMarkerIcon: (marker: L.Marker, isDragging: boolean) => void) => {
  const { setOpenDrawer, setBottomComponent } = useDrawerStore();
  const { setDragging, isDraggingEnabled } = useMapStore();

  const isReubicacionActive = useMemo(() => 
    currentBottomHallazgo?.data && isDraggingEnabled(currentBottomHallazgo.data.id),
    [currentBottomHallazgo, isDraggingEnabled]
  );

  const handleReubicar = useCallback(() => {
    if (!marker || !currentBottomHallazgo?.data) return;

    if (isReubicacionActive) {
      console.log('isReubicacionActive true', isReubicacionActive);
      updateMarkerIcon(marker, false);
      setDragging(currentBottomHallazgo.data.id, false);
      setBottomComponent(DrawersEnum.Hallazgo, { ...currentBottomHallazgo, zIndex: 1000 });
    } else {
      console.log('isReubicacionActive false', isReubicacionActive);
      setOpenDrawer(DrawersEnum.Hallazgo, false);
      updateMarkerIcon(marker, true);
      setTimeout(() => {
        if (currentBottomHallazgo?.data?.geolocation) {
          setDragging(currentBottomHallazgo.data.id, true);
          setBottomComponent(DrawersEnum.Hallazgo, { ...currentBottomHallazgo, zIndex: 1300 });
          marker.on('dragend', () => {
            const newLatLng = marker.getLatLng();
            console.log('Nueva posición:', newLatLng);
          });
          map.flyTo([currentBottomHallazgo.data.geolocation.latitude, currentBottomHallazgo.data.geolocation.longitude], 16);
        }
      }, 500);
    }
  }, [marker, currentBottomHallazgo, isReubicacionActive, map, setOpenDrawer, setBottomComponent, setDragging, updateMarkerIcon]);

  const handleSaveGeolocation = useCallback(async () => {
    if (!currentBottomHallazgo?.data || !marker) return;
    const newLatLng = marker.getLatLng();
    try {
      await HallazgoService.update({
        id: currentBottomHallazgo.data.id,
        geolocation: {
          latitude: newLatLng.lat,
          longitude: newLatLng.lng
        }
      });
      console.log('Ubicación actualizada con éxito');
      handleReubicar(); // Para desactivar el modo de reubicación
    } catch (error) {
      console.error('Error al actualizar la ubicación:', error);
    }
  }, [currentBottomHallazgo, marker, handleReubicar]);

  return { isReubicacionActive, handleReubicar, handleSaveGeolocation };
};