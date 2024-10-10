import { useDrawerStore } from '@/stores/drawer.store';
import BottomDrawer from '../drawers/BottomDrawer';
import RutaRecordContent from './RutaRecordContent';

const RutaRecordBottomDrawer: React.FC = () => {
  const { currentBottomRutaRecord, setCurrentBottomRutaRecord } = useDrawerStore();

  return (
    <BottomDrawer
      currentBottom={currentBottomRutaRecord}
      setCurrentBottom={setCurrentBottomRutaRecord}
    >
      <RutaRecordContent rutaRecord={currentBottomRutaRecord.rutaRecord} />
    </BottomDrawer>
  );
};

export default RutaRecordBottomDrawer;