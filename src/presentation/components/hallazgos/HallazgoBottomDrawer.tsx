import { Button, Space, Typography } from 'antd';
import { useDrawerStore } from '@/stores/drawer.store';
import HallazgoContent from '@/presentation/components/hallazgos/HallazgoContent';
import BottomDrawer from '../drawers/BottomDrawer';
import { useMapStore } from '@/stores/map.store';
import { useMap } from 'react-leaflet';
import { useState } from 'react';
import { HallazgoService } from '@/services';
import { useAuthStore } from '@/stores/auth.store';
import markerIcon1 from '@/assets/marker-icon-01.png';
import markerIcon2 from '@/assets/marker-icon-02.png';
import L from 'leaflet';

const { Text } = Typography;

const HallazgoBottomDrawer: React.FC = () => {
  const map = useMap();
  const authUser = useAuthStore((state) => state.authUser);
  const { currentBottomHallazgo, setCurrentBottomHallazgo, setOpenMarkersDrawer } = useDrawerStore();
  const [heightVariant, setHeightVariant] = useState(0);
  const { markerRefs, enableDragging, disableDragging, isDraggingEnabled } = useMapStore();
  

  if (!authUser ||!currentBottomHallazgo.hallazgo) {
    return null;
  }

  const marker = markerRefs.get(currentBottomHallazgo.hallazgo.id);
  console.log("marker", marker);
  // @ts-ignore
  const updateLocationHallazgo = async(newLatLng: L.LatLng) => {
    console.log('Nueva posición:', newLatLng);
    // Aquí puedes agregar lógica para actualizar la posición del hallazgo en tu estado o base de datos
    const response = await HallazgoService.update({
      id: currentBottomHallazgo?.hallazgo?.id!,
      geolocation: {
        latitude: newLatLng.lat,
        longitude: newLatLng.lng
      }
    });
    console.log('response', response);
  };

  const updateMarkerIcon1 = (marker: L.Marker) => {
    const newIcon = L.icon({
      iconUrl: markerIcon1,
      iconSize: [30, 30]
    });
    marker.setIcon(newIcon);
  };

  const updateMarkerIcon2 = (marker: L.Marker) => {
    const newIcon = L.icon({
      iconUrl: markerIcon2,
      iconSize: [30, 30]
    });
    marker.setIcon(newIcon);
  };

  const handleReubicar = () => {
    if(!marker) return;
    if(!currentBottomHallazgo.hallazgo) return;
    console.log("isDraggingEnabled", isDraggingEnabled(currentBottomHallazgo.hallazgo.id));

    if (isDraggingEnabled(currentBottomHallazgo.hallazgo.id)) {
      console.log("Cancelando reubicación");
      setHeightVariant(0);
      updateMarkerIcon1(marker);
      disableDragging(currentBottomHallazgo.hallazgo.id);
      console.log("Disabling dragging", currentBottomHallazgo.hallazgo.id);
    } else {
      setOpenMarkersDrawer(false);
      updateMarkerIcon2(marker);
      setTimeout(() => {
        if (currentBottomHallazgo?.hallazgo?.geolocation) {
          setHeightVariant(300);
          map.flyTo([currentBottomHallazgo.hallazgo.geolocation.latitude, currentBottomHallazgo.hallazgo.geolocation.longitude], 16);
          //openPopup(currentBottomHallazgo.hallazgo.id);
          console.log("Enabling dragging");
          updateMarkerIcon2(marker);
          enableDragging(currentBottomHallazgo.hallazgo.id);
          marker.on('dragend', () => {
            const newLatLng = marker.getLatLng();
            console.log('Nueva posición:', newLatLng);
            //updateLocationHallazgo(newLatLng);
          });
          
        }
      }, 500);
    }
  };

  const handleCloseDrawer = () => {
    if(!currentBottomHallazgo.hallazgo || !marker) return;
    console.log("isDraggingEnabled", isDraggingEnabled(currentBottomHallazgo.hallazgo.id));
    console.log("Cancelando reubicación");
    setHeightVariant(0);
    updateMarkerIcon1(marker);
    disableDragging(currentBottomHallazgo.hallazgo.id);
    console.log("Disabling dragging", currentBottomHallazgo.hallazgo.id);
  };

  const handleSaveGeolocation = () => {
    console.log("Guardando ubicación");
  };

  const shortNumber = (number: number | undefined) => {
    if (!number) return 0;
    return number.toFixed(6);
  };

  return (
    <BottomDrawer
      heightVariant={heightVariant}
      setHeightVariant={setHeightVariant}
      currentBottom={currentBottomHallazgo}
      setCurrentBottom={setCurrentBottomHallazgo}
      onClose={handleCloseDrawer}
      extra={
        authUser.id_hallazgo_gestion_iniciada === currentBottomHallazgo.hallazgo.id && 
        <Space>
          <Text>{shortNumber(currentBottomHallazgo.hallazgo.geolocation?.latitude!)}</Text> / 
          <Text>{shortNumber(currentBottomHallazgo.hallazgo.geolocation?.longitude!)}</Text>
          <Button variant="outlined" onClick={handleReubicar}>
            {isDraggingEnabled(currentBottomHallazgo.hallazgo.id) ? "Cancel" : "Reubicar"}
          </Button>
          {isDraggingEnabled(currentBottomHallazgo.hallazgo.id) && 
          <Button  onClick={handleSaveGeolocation}>
            OK
          </Button>}
        </Space>
      }
    >
      <HallazgoContent hallazgo={currentBottomHallazgo.hallazgo} />
    </BottomDrawer>
  );
};

export default HallazgoBottomDrawer;