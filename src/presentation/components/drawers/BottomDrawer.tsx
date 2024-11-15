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
  id: string;
}

const BottomDrawer: React.FC<BottomDrawerProps> = ({children, extra, currentBottom, setCurrentBottom, heightVariant=0, setHeightVariant = () => {}, onClose, id}) => {
  //console.log("BottomDrawer")
  const { lg } = useResponsive();
  if(heightVariant === 0 && currentBottom.isOpen) {
    //primero comprobar si disableMapInteractions existe, si no existe, no hacer nada
    if((window as any).disableMapInteractions) {
      (window as any).disableMapInteractions();
    }
  }
  return (
    <Drawer
      open={currentBottom.isOpen}
      placement="bottom"
      mask={false}
      onClose={() => {onClose && onClose();setCurrentBottom({...currentBottom, isOpen: false}); setHeightVariant && setHeightVariant(0); }}
      getContainer={false}
      height={lg ? (700 - heightVariant) : (378 - heightVariant)}
      rootStyle={{width: lg ? "870px" : "100%", margin: lg ? "0 auto" : "0"}}
      zIndex={currentBottom.zIndex}
      extra={extra}
      id={id}
      destroyOnClose={true}
    >
      {children}
    </Drawer>
  );
};

export default BottomDrawer;
