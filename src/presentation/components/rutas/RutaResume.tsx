import React, { useEffect, useRef } from 'react';
import { Typography, Tag } from 'antd';
import { Ruta, RutaStatusEnum } from '@/modules/ruta/domain/Ruta';
import { UserService } from '@/services';
const { Title } = Typography;

interface RutaResumeProps {
  ruta: Ruta;
}

const RutaResume: React.FC<RutaResumeProps> = ({ ruta }) => {
  const rutaInfo = useRef<{status: RutaStatusEnum, color: string}>({status: RutaStatusEnum.Asignada, color: 'blue'});
  useEffect(() => {
    const fetchUsers = async () => {
      const fetchedUsers = await UserService.getAll();
      const userWithRutaIniciada = fetchedUsers.find(user => user.id_ruta_iniciada === ruta.id);
      if(userWithRutaIniciada) {
        rutaInfo.current.status = RutaStatusEnum.EnGestion;
        rutaInfo.current.color = 'yellow';
      }
    };
    fetchUsers();
  }, []);
  return (
    <>
      <Tag color={rutaInfo.current.color}>{rutaInfo.current.status}</Tag>
      <Title level={4}>{ruta.nombre}</Title>
    </>
  );
};

export default RutaResume;
