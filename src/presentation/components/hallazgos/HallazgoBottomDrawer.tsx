import React from 'react';
//import { useMap } from 'react-leaflet';
import HallazgoContent from '@/presentation/components/hallazgos/HallazgoContent';
import BottomDrawer from '@/presentation/components/drawers/BottomDrawer';
import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import { useAuthStore } from '@/stores/auth.store';
//import { useReubicacion } from './hooks/useReubicacion';
import { HallazgoService } from '@/services';
import HallazgoReubicacionControls from './HallazgoReubicacionControls';
import { useMapStore } from '@/stores/map.store';
import { getMarkerIcon } from './utils/marker.utils';
import L from 'leaflet';

const HallazgoBottomDrawer: React.FC = () => {
  const { authUser } = useAuthStore();
  const { setBottomComponent } = useDrawerStore();
  const currentBottomHallazgo = useDrawerStore((state) => state.bottomComponents.hallazgo);
  const setDragging = useMapStore((state) => state.setDragging);
  const marker = useMapStore((state)=> state.markerRefs.get(currentBottomHallazgo.data?.id || ''))

  const updateMarkerIcon = (marker: L.Marker | null, isDragging: boolean) => {
    if (!marker || !currentBottomHallazgo.data) return;
    marker.setIcon(getMarkerIcon(currentBottomHallazgo.data.estado_gestion, isDragging));
  };

  const isReubicacionActive = !!(currentBottomHallazgo.data && useMapStore.getState().isDraggingEnabled(currentBottomHallazgo.data.id));

  const handleCloseDrawer = () => {
    if (!currentBottomHallazgo.data || !marker) return;
    updateMarkerIcon(marker, false);
    setDragging(currentBottomHallazgo.data.id, false);
    (window as any).enableMapInteractions();
  }

  if (!authUser || !currentBottomHallazgo?.data) {
    return null;
  }

  const handleReubicar = () => {
    if (!marker || !currentBottomHallazgo?.data) return;
    
    if (isReubicacionActive) {
      console.log('handleReubicar isReubicacionActive true', isReubicacionActive);
      updateMarkerIcon(marker, false);
      setDragging(currentBottomHallazgo.data.id, false);
      //setBottomComponent(DrawersEnum.Hallazgo, { ...currentBottomHallazgo, zIndex: 1000 });
    } else {
      console.log('handleReubicar isReubicacionActive false', isReubicacionActive);
      //setOpenDrawer(DrawersEnum.Hallazgo, false);
      updateMarkerIcon(marker, true);
      setDragging(currentBottomHallazgo.data.id, true);
      setTimeout(() => {
        if (currentBottomHallazgo?.data?.geolocation) {
          
          //setBottomComponent(DrawersEnum.Hallazgo, { ...currentBottomHallazgo, zIndex: 1300 });
          /*marker.on('dragend', () => {
            const newLatLng = marker.getLatLng();
            console.log('Nueva posición:', newLatLng);
          });*/
          //map.flyTo([currentBottomHallazgo.data.geolocation.latitude, currentBottomHallazgo.data.geolocation.longitude], 16);
          //console.log("draggableMarkers2", updatedDraggableMarkers);
        }
      }, 500);
    }

  }

  const handleSaveGeolocation = async () => {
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
  }

  return (
    <BottomDrawer
      data-testid="hallazgo-drawer-bottom"
      id="hallazgo-drawer-bottom"
      heightVariant={isReubicacionActive ? 300 : 0}
      setHeightVariant={() => {}}
      currentBottom={currentBottomHallazgo}
      setCurrentBottom={(bottomComponent) => setBottomComponent(DrawersEnum.Hallazgo, bottomComponent)}
      onClose={handleCloseDrawer}
      extra={
        authUser.id_hallazgo_gestion_iniciada === currentBottomHallazgo.data.id && 
        <HallazgoReubicacionControls
          latitude={currentBottomHallazgo.data.geolocation?.latitude}
          longitude={currentBottomHallazgo.data.geolocation?.longitude}
          isReubicacionActive={isReubicacionActive}
          onReubicar={handleReubicar}
          onSaveGeolocation={handleSaveGeolocation}
        />
      }
    >
      <HallazgoContent hallazgo={currentBottomHallazgo.data} />
    </BottomDrawer>
  );
};


export default HallazgoBottomDrawer;
