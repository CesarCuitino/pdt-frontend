import React from 'react';
import { Drawer} from 'antd';
import { useResponsive } from '@/hooks/useResponsive';

interface CustomDrawerProps {
  open: boolean | undefined;
  onClose: () => void;
  children: React.ReactNode;
}

const CustomDrawerLeft: React.FC<CustomDrawerProps> = ({open, onClose, children}) => {
  const { lg } = useResponsive();

  return (
    <Drawer
      className="drawer-close-button-right"
      open={open}
      onClose={onClose}
      placement="left"
      mask={false}
      getContainer={false}
      style={{width: lg ? "420px" : "378px"}}
    >
      {children}
    </Drawer>
  );
};

export default CustomDrawerLeft;