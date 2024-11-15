import { useMap } from 'react-leaflet';
import { useMapStore } from '@/stores/map.store';
import { useDrawerStore } from '@/stores/drawer.store';
import { useAuthStore } from '@/stores/auth.store';
import { DrawersEnum } from '@/stores/drawer.store';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
//import { UserService } from '@/services';
import { useCallback } from 'react';
import { User } from '@/modules/user/domain/User';
//import { Auth } from '@/modules/auth/domain/Auth';

export const useHallazgoActions = (hallazgo: Hallazgo) => {
  const map = useMap();
  const { openPopup } = useMapStore();
  const { setOpenDrawer, setBottomComponent } = useDrawerStore();
  /*const { authUser } = useAuthStore((state) => ({
    authUser: state.authUser
  })) as { authUser: User  };*/
  const { authUser } = useAuthStore() as { authUser: User  }

  const handleFichaClick = useCallback(() => {
    setOpenDrawer(DrawersEnum.Hallazgo, false);
    setBottomComponent(DrawersEnum.Hallazgo, { data: hallazgo, isOpen: true, zIndex: 1001 });
    
    map.closePopup();
  }, [hallazgo, map, setOpenDrawer, setBottomComponent]);

  const handleMapClick = useCallback(() => {
    setOpenDrawer(DrawersEnum.Hallazgo, false);
    setTimeout(() => {
      if (hallazgo.geolocation) {
        window.dispatchEvent(new CustomEvent('toggleMapTracking', { detail: { enabled: false } }));
        map.flyTo([hallazgo.geolocation.latitude, hallazgo.geolocation.longitude], 16, {
          duration: 2
        }).on('complete', () => {
          console.log("onComplete?")
          setTimeout(() => {
              (window as any).enableMapTracking();
              openPopup(hallazgo.id);
            }, 100);
        });
      }
    }, 500);
    /*setTimeout(() => {
      if (hallazgo.geolocation) {
        window.dispatchEvent(new CustomEvent('toggleMapTracking', { detail: { enabled: false } }));
        map.flyTo([hallazgo.geolocation.latitude, hallazgo.geolocation.longitude], 16, {
          duration: 2
        }).on('moveend', () => {
          setTimeout(() => {
            window.dispatchEvent(new CustomEvent('toggleMapTracking', { detail: { enabled: true } }));
            openPopup(hallazgo.id);
          }, 100);
        });
      }
    }, 500);*/
  }, [hallazgo, map, openPopup, setOpenDrawer]);

  const handleIniciarGestion = useCallback(async () => {
    console.log("handleIniciarGestion", hallazgo.id);
    /*if (authUser) {
      const updatedUser = await UserService.update({ 
        ...authUser, 
        id_hallazgo_gestion_iniciada: authUser.id_hallazgo_gestion_iniciada ? null : hallazgo.id 
      });
      setAuth(updatedUser, { accessToken: null, refreshToken: null });
    }*/
  }, [authUser, hallazgo.id]);

  return { handleFichaClick, handleMapClick, handleIniciarGestion };
};