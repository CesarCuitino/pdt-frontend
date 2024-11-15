import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import RutaContent from '@/presentation/components/rutas/RutaContent';
import BottomDrawer from '../drawers/BottomDrawer';

const RutaBottomDrawer: React.FC = () => {
  const { bottomComponents, setBottomComponent } = useDrawerStore();

  return (
    <BottomDrawer
      id="ruta-drawer-bottom"
      currentBottom={bottomComponents.ruta}
      setCurrentBottom={(bottomComponent) => setBottomComponent(DrawersEnum.Ruta, bottomComponent)}
      onClose={() => setBottomComponent(DrawersEnum.Ruta, { ...bottomComponents.ruta, data: null, isOpen: false })}
    >
      <RutaContent ruta={bottomComponents.ruta.data} />
    </BottomDrawer>
  );
};

export default RutaBottomDrawer;