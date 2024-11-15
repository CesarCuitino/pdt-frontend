import React from 'react';
import { Empty, Space } from 'antd';
import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import HallazgoCard from './HallazgoCard';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import CustomDrawerLeft from '@/presentation/components/drawers/CustomDrawerLeft';
import { useAuthStore } from '@/stores/auth.store';
import { isUserRoleTerreno } from '@/presentation/utils/role.utils';

interface MarkersDrawerProps {
  hallazgos: Hallazgo[];
}

const HallazgoDrawer: React.FC<MarkersDrawerProps> = ({ hallazgos }) => {
  //console.log("HallazgoDrawer");
  const { openDrawers, toggleDrawer } = useDrawerStore();
  const { authUser } = useAuthStore();
  //console.log("authUser en HallazgoDrawer", authUser);
  const emptyMessage = isUserRoleTerreno({user:authUser}) ? "No tiene Hallazgos asignados" : "No hay Hallazgos";

  return (
    <CustomDrawerLeft id="hallazgo-drawer-left" open={openDrawers.hallazgo} onClose={() => {toggleDrawer(DrawersEnum.Hallazgo);/*(window as any).handleDrawerInteraction(e)*/}}>
      <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
        {hallazgos.length > 0 
        ? hallazgos.map((hallazgo, idx) => <HallazgoCard key={idx}hallazgo={hallazgo}/>)
        : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={emptyMessage} />}
      </Space>
    </CustomDrawerLeft>
  );
};

export default HallazgoDrawer;