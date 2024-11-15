import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import BottomDrawer from '../drawers/BottomDrawer';
import RutaRecordContent from './RutaRecordContent';

const RutaRecordBottomDrawer: React.FC = () => {
  const { bottomComponents, setBottomComponent } = useDrawerStore();

  return (
    <BottomDrawer
      id="ruta-record-drawer-bottom"
      currentBottom={bottomComponents.rutaRecord}
      setCurrentBottom={(bottomComponent) => setBottomComponent(DrawersEnum.RutaRecord, bottomComponent)}
    >
      <RutaRecordContent rutaRecord={bottomComponents.rutaRecord.data} />
    </BottomDrawer>
  );
};

export default RutaRecordBottomDrawer;