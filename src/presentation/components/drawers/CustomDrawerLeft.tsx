import { Drawer, DrawerProps} from 'antd';
import { useResponsive } from '@/hooks/useResponsive';

interface CustomDrawerProps {
  id: string;
  open: boolean | undefined;
  onClose: DrawerProps['onClose'];
  children: React.ReactNode;
}

const CustomDrawerLeft: React.FC<CustomDrawerProps> = ({open, onClose, children, id}) => {
  const { lg } = useResponsive();

  return (
    <Drawer
      id={id}
      className="drawer-close-button-right custom-drawer-left"
      open={open}
      onClose={onClose && ((e) => onClose(e))}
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