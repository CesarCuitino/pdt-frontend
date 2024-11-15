import { Marker, Popup } from 'react-leaflet';
import { HallazgoService, UserService } from '@/services';
import { useGeolocated } from 'react-geolocated';
import { useEffect } from 'react';
import { useAuthStore } from '@/stores/auth.store';

interface LocationMarkerProps {}

const LocationMarker: React.FC<LocationMarkerProps> = () => {
  const { authUser } = useAuthStore();
  const { coords } = useGeolocated({
    positionOptions: { enableHighAccuracy: true },
    userDecisionTimeout: 5000,
    watchPosition: true,
  });

  const getHallazgoLocation = async (idHallazgoGestionIniciada: string) => {
    const response = await HallazgoService.getById(idHallazgoGestionIniciada)
    return response?.geolocation
  }

  useEffect(() => {
    const updateLocation = async () => {
      if (coords) {
        const userLocation = {
          latitude: coords.latitude,
          longitude: coords.longitude,
        };
        console.log("userLocation", userLocation);
        const idHallazgoGestionIniciada = authUser?.id_hallazgo_gestion_iniciada;
        if(idHallazgoGestionIniciada) {
          const hallazgoLocation = await getHallazgoLocation(idHallazgoGestionIniciada)
          const userRouting = [userLocation,hallazgoLocation]
          localStorage.setItem('pdt_user_routing', JSON.stringify(userRouting));
        }

        UserService.update({
          id: authUser?.id || '',
          geolocation: userLocation,
        })
          .catch(error => console.error('Error al guardar la ubicación:', error));
      }
    };

    updateLocation();
  }, [coords]);

  const authUserGeolocation = {
    latitude: coords ? coords.latitude : -36.8216493,
    longitude: coords ? coords.longitude : -73.05106,
  };
  /*const map = useMap();

  useEffect(() => {
    if (geolocation) {
      map.flyTo([geolocation.latitude, geolocation.longitude], 16);
    }
  }, [map, geolocation]);

  if (!geolocation) return null;*/
  
  return (
    <Marker position={[authUserGeolocation.latitude, authUserGeolocation.longitude]}>
      <Popup>Usted está aquí</Popup>
    </Marker>
  );
};

export default LocationMarker;