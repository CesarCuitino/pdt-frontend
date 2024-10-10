import React from 'react';
import { Button, Divider, Space } from 'antd';
import HallazgoResume from './HallazgoResume';
import { useMapStore } from '@/stores/map.store';
import { useMap } from 'react-leaflet';
import { useDrawerStore } from '@/stores/drawer.store';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import { FiNavigation } from 'react-icons/fi';
import { isUserTerrenoInGestion } from '@/presentation/utils/role.utils';
import { useAuthStore } from '@/stores/auth.store';
import { User } from '@/modules/user/domain/User';
import { UserService } from '@/services';

interface HallazgoCardContentProps {
  hallazgo: Hallazgo;
  showMapButton?: boolean;
  modo_gestion?: boolean;
  onRemove?: (id: number) => void;
}

const HallazgoCardContent: React.FC<HallazgoCardContentProps> = ({
  hallazgo,
  showMapButton = true,
  modo_gestion = false,
  onRemove
}) => {
  const map = useMap();
  const authUser = useAuthStore((state) => state.authUser) as User;
  const setAuthUser = useAuthStore((state) => state.setAuthUser);
  const { openPopup } = useMapStore();
  const { setOpenMarkersDrawer, setCurrentBottomHallazgo } = useDrawerStore();

  const handleFichaClick = () => {
    setOpenMarkersDrawer(false);
    setCurrentBottomHallazgo({hallazgo: hallazgo, isOpen: true, zIndex: 1001});
    map.closePopup();
    if (hallazgo.geolocation) {
      map.flyTo([
        hallazgo.geolocation.latitude - 0.0025,
        hallazgo.geolocation.longitude,
      ]);
    }
  };

  const handleMapClick = (e: React.MouseEvent) => {
    setOpenMarkersDrawer(false);
    console.log("HallazgoCard Ir event target:", e.target);
    setTimeout(() => {
      if (hallazgo.geolocation) {
        map.flyTo([hallazgo.geolocation.latitude, hallazgo.geolocation.longitude], 16);
        openPopup(hallazgo.id);
      }
    }, 500);
  };

  const handleIniciarGestion = async () => {
    const updatedUser = await UserService.update({ ...authUser, id_hallazgo_gestion_iniciada: authUser.id_hallazgo_gestion_iniciada ? null : hallazgo.id });
    setAuthUser(updatedUser);
  };

  return (
    <>
      <HallazgoResume hallazgo={hallazgo} />
      <Divider />
      <Space direction="horizontal" size="middle" style={{ display: "flex", flexWrap: "wrap" }}>
        <Button type="primary" onClick={handleFichaClick}>
          Ficha
        </Button>
        {showMapButton && (
          <Button type="default" onClick={handleMapClick}>
            Ver en mapa
          </Button>
        )}
        {modo_gestion && (
          <Button
            color="danger"
            variant="outlined"
            onClick={() => onRemove && onRemove(hallazgo.id)}
          >
            Quitar
          </Button>
        )}
        {isUserTerrenoInGestion({user:authUser, hallazgo}) &&
          <Button
            onClick={handleIniciarGestion}
            type="primary"
            style={{ backgroundColor: authUser.id_hallazgo_gestion_iniciada ? "#ff4d4f" : "#1677FF" }}
            color={authUser.id_hallazgo_gestion_iniciada ? "danger" : "primary"}
            icon={<FiNavigation />}>
            {authUser.id_hallazgo_gestion_iniciada ? "Terminar Gestión" : "Iniciar Gestión"}
          </Button>
        }
      </Space>
    </>
  );
};

export default HallazgoCardContent;