import React from 'react';
import { Typography, Tag } from 'antd';
import { Ruta } from '@/modules/ruta/domain/Ruta';
const { Title } = Typography;

interface RutaResumeProps {
  ruta: Ruta;
}

const RutaResume: React.FC<RutaResumeProps> = ({ ruta }) => {
  return (
    <>
      <Tag color='blue' bordered={false}>Estado</Tag>
      <Title level={4}>{ruta.nombre}</Title>
    </>
  );
};

export default RutaResume;
