import React from 'react';
import { Typography, Tag, Space } from 'antd';
import { RutaRecord } from '@/modules/ruta_record/domain/RutaRecord';
import { formatDate } from '@/shared/utils/formatDate';
import ErrorBoundary from '../ErrorBoundary';
import { RutaStatusEnum } from '@/modules/ruta_record/domain/RutaRecord';
const { Text, Title } = Typography;

interface RutaRecordResumeProps {
  rutaRecord: RutaRecord;
}

const getColorByStatus = (status: RutaStatusEnum) => {
  switch (status) {
    case RutaStatusEnum.Asignada:
      return 'red';
    case RutaStatusEnum.EnGestion:
      return 'yellow';
    case RutaStatusEnum.Terminada:
      return 'green';
  }
}

const RutaRecordResume: React.FC<RutaRecordResumeProps> = ({ rutaRecord }) => {
  return (
    <ErrorBoundary fallback={<div>Error en el componente RutaRecordResume</div>}>
      <Tag color={getColorByStatus(rutaRecord.ruta_status)}>{rutaRecord.ruta_status}</Tag>
      <Title level={4}>{rutaRecord.id}</Title>
      <Space direction='vertical'>
      <Text>Asignada el {formatDate(rutaRecord.fecha_asignacion)}</Text>
      {!rutaRecord.fecha_fin && rutaRecord.fecha_inicio && <Text>Iniciada el {formatDate(rutaRecord.fecha_inicio)}</Text>}
      {rutaRecord.fecha_fin && <Text>Completada el {formatDate(rutaRecord.fecha_fin)}</Text>}
      </Space>
    </ErrorBoundary>
  );
};

export default RutaRecordResume;
