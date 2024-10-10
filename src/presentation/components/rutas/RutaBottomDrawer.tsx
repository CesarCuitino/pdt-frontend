import { useDrawerStore } from '@/stores/drawer.store';
import RutaContent from '@/presentation/components/rutas/RutaContent';
import BottomDrawer from '../drawers/BottomDrawer';

const RutaBottomDrawer: React.FC = () => {
  const { currentBottomRuta, setCurrentBottomRuta } = useDrawerStore();

  return (
    <BottomDrawer
      currentBottom={currentBottomRuta}
      setCurrentBottom={setCurrentBottomRuta}
    >
      <RutaContent ruta={currentBottomRuta.ruta} />
    </BottomDrawer>
  );
};

export default RutaBottomDrawer;