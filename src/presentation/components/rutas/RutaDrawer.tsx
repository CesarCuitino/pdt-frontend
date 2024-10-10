import React from 'react';
import { Space} from 'antd';
import { useDrawerStore } from '@/stores/drawer.store';
import CustomDrawerLeft from '@/presentation/components/drawers/CustomDrawerLeft';
import { Ruta } from '@/modules/ruta/domain/Ruta';
import RutaCard from './RutaCard';


const RutaDrawer: React.FC<{rutas: Ruta[]}> = ({rutas}) => {
  const { openRutasDrawer, toggleRutasDrawer } = useDrawerStore();

  return (
    <CustomDrawerLeft open={openRutasDrawer} onClose={toggleRutasDrawer}>
      <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
        {rutas && rutas.map((ruta, idx) => (
          <RutaCard key={idx} ruta={ruta} />
        ))}
      </Space>
    </CustomDrawerLeft>
  );
};

export default RutaDrawer;