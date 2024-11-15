import React, { useEffect, useState } from 'react';
import { Avatar, Space, Tooltip, Typography } from 'antd';
import { FiNavigation, FiMapPin } from 'react-icons/fi';
import { User } from '@/modules/user/domain/User';
import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import { HallazgoService, RutaService } from '@/services';
//import { useGeolocated } from 'react-geolocated';
import useNetworkStatus from '@/hooks/useNetworkStatus';
import { MdOutlineSync, MdOutlineSyncDisabled } from 'react-icons/md';
import { isUserRoleAdminOrOficina } from '@/presentation/utils/role.utils';
import { useAuthStore } from '@/stores/auth.store';
import { Ruta } from '@/modules/ruta/domain/Ruta';

interface UserStatusProps {
  user: User | null;
  alt?:boolean;
}

const { Text } = Typography;

const UserStatus: React.FC<UserStatusProps> = ({ user, alt = false }) => {

  if (!user) {
    return null;
  }

  const { setBottomComponent } = useDrawerStore();
  //const authUser = useAuthStore((state) => state.authUser);
  const { authUser } = useAuthStore() as { authUser: User };
  const [rutaIniciada, setRutaIniciada] = useState<Ruta|null>(null);
  
  // @ts-ignore
  const handleShowHallazgo = async() => {
    console.log("handleShowHallazgo")
    if (user.id_hallazgo_gestion_iniciada) {
      const hallazgo = await HallazgoService.getById(user.id_hallazgo_gestion_iniciada);
      hallazgo && setBottomComponent(DrawersEnum.Hallazgo, { data: hallazgo, isOpen: true, zIndex: 1000 });
    }
  }
  
  // @ts-ignore
  const handleShowRuta = async() => {
    if (user.id_ruta_iniciada) {
      const ruta = await RutaService.getById(user.id_ruta_iniciada);
      console.log("ruta", ruta)
      setBottomComponent(DrawersEnum.Usuario, { data: null, isOpen: false, zIndex: 1000 });
      ruta && setBottomComponent(DrawersEnum.Ruta, { data: ruta, isOpen: true, zIndex: 1001 });
    }
  }

  const isOnline = useNetworkStatus();

  /*const { coords, isGeolocationAvailable, isGeolocationEnabled } =
    useGeolocated({
      positionOptions: {
        enableHighAccuracy: false,
      },
      userDecisionTimeout: 5000,
    });*/

  useEffect(() => {
    if(user.id_ruta_iniciada!==null) {
      const idRutaIniciada = user.id_ruta_iniciada;
      const fetchRuta = async() => {
        const ruta = await RutaService.getById(idRutaIniciada);
        setRutaIniciada(ruta)
      }
      fetchRuta()
    }
  }, [user.id_ruta_iniciada])
    
  return (
    <Space data-testid="user-status">
      <div>
      <Tooltip placement="bottom" title={user.id_hallazgo_gestion_iniciada ? "Caso iniciado" : "Caso no iniciado"} arrow={true}>
        <Avatar 
          style={{ 
            backgroundColor: user.id_hallazgo_gestion_iniciada ? '#87d068' : '#cbd5e1',
            cursor: 'pointer'
          }} 
          icon={<FiNavigation />} 
        />
      </Tooltip>
      </div>
      <div>
      <Tooltip placement="bottom" title={user.id_ruta_iniciada ? "Ruta iniciada" : "Ruta no iniciada"} arrow={true}>
        <Avatar 
          style={{ 
            backgroundColor: user.id_ruta_iniciada ? '#87d068' : '#cbd5e1',
            cursor: 'pointer'
          }} 
          icon={<FiMapPin />} 
        />
      </Tooltip>
      </div>
      {!alt && (
      isOnline ? (
              <Tooltip placement="bottom" title="Sincronizado" arrow={true}><Avatar style={{ backgroundColor: '#87d068' }} icon={<MdOutlineSync />} /></Tooltip>
            ) : (
              <Tooltip placement="bottom" title="No sincronizado" arrow={true}><Avatar style={{ backgroundColor: '#ff4d4f' }} icon={<MdOutlineSyncDisabled />} /></Tooltip>
      ))}
      {/*!isGeolocationAvailable ? (
        <div>Geolocalización no soportada</div>
            ) : !isGeolocationEnabled ? (
              <div>Geolocalización inactiva</div>
            ) : coords ? (
              <></>
            ) : (
              <></>
      )*/}
      {isUserRoleAdminOrOficina({user: authUser}) && (
        <>
          {user.id_hallazgo_gestion_iniciada && <Text strong>Caso iniciado</Text>}
          {!user.is_online && <Text strong>Última conexión</Text>}
          {user.id_ruta_iniciada && !user.id_hallazgo_gestion_iniciada && <Text strong>En {rutaIniciada?.nombre}</Text>}
          {!user.id_ruta_iniciada && !user.id_hallazgo_gestion_iniciada && user.is_online && <Text strong>Disponible</Text>}
        </>
      )}
    </Space>
  );
};

export default UserStatus;
