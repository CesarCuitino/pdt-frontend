import React from 'react';
import { Space } from 'antd';
import { useDrawerStore } from '@/stores/drawer.store';
import HallazgoCard from './HallazgoCard';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import CustomDrawerLeft from '@/presentation/components/drawers/CustomDrawerLeft';

interface MarkersDrawerProps {
  hallazgos: Hallazgo[];
}

const HallazgoDrawer: React.FC<MarkersDrawerProps> = ({ hallazgos }) => {
  const { openMarkersDrawer, toggleMarkersDrawer } = useDrawerStore();

  return (
    <CustomDrawerLeft open={openMarkersDrawer} onClose={toggleMarkersDrawer}>
      <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
        {hallazgos && hallazgos.map((hallazgo, idx) => <HallazgoCard key={idx}hallazgo={hallazgo}/>)}
      </Space>
    </CustomDrawerLeft>
  );
};

export default HallazgoDrawer;