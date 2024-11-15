import React from 'react';
import { Space} from 'antd';
import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import CustomDrawerLeft from '@/presentation/components/drawers/CustomDrawerLeft';
import { RutaRecord } from '@/modules/ruta_record/domain/RutaRecord';
import RutaRecordCard from './RutaRecordCard';
import ErrorBoundary from '../ErrorBoundary';

const RutaRecordDrawer: React.FC<{rutaRecords: RutaRecord[]}> = ({rutaRecords}) => {
  const { openDrawers, toggleDrawer } = useDrawerStore();

  return (
    <CustomDrawerLeft id="ruta-record-drawer-left" open={openDrawers.rutaRecord} onClose={() => toggleDrawer(DrawersEnum.RutaRecord)}>
      <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
        {rutaRecords && rutaRecords.map((rutaRecord, idx) => (
          <ErrorBoundary key={idx} fallback={<div>Error en el componente RutaRecordCard</div>}><RutaRecordCard rutaRecord={rutaRecord} /></ErrorBoundary>
        ))}
      </Space>
    </CustomDrawerLeft>
  );
};

export default RutaRecordDrawer;