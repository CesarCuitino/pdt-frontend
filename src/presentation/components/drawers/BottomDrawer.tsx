import { Drawer } from 'antd';
import { useResponsive } from '@/hooks/useResponsive';

interface BottomDrawerProps {
  children: React.ReactNode;
  extra?: React.ReactNode;
  onClose?: () => void;
  currentBottom: any;
  setCurrentBottom: (currentBottom: any) => void;
  heightVariant?: number;
  setHeightVariant?: (heightVariant: number) => void;
}

const BottomDrawer: React.FC<BottomDrawerProps> = ({children, extra, currentBottom, setCurrentBottom, heightVariant=0, setHeightVariant, onClose}) => {
  const { lg } = useResponsive();
  return (
    <Drawer
      open={currentBottom.isOpen}
      onClose={() => {setCurrentBottom({...currentBottom, isOpen: false}); setHeightVariant && setHeightVariant(0); onClose && onClose();}}
      placement="bottom"
      mask={false}
      getContainer={false}
      height={lg ? (700 - heightVariant) : (378 - heightVariant)}
      rootStyle={{width: lg ? "870px" : "100%", margin: lg ? "0 auto" : "0"}}
      zIndex={currentBottom.zIndex}
      extra={extra}
    >
      {children}
    </Drawer>
  );
};

export default BottomDrawer;
