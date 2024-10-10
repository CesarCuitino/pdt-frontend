import { useDrawerStore } from '@/stores/drawer.store';
import StatisticContent from './StatisticContent';
import BottomDrawer from '../drawers/BottomDrawer';

const StaticticBottomDrawer: React.FC = () => {
  const { currentBottomStatistic, setCurrentBottomStatistic } = useDrawerStore();

  return (
    <BottomDrawer
      currentBottom={currentBottomStatistic}
      setCurrentBottom={setCurrentBottomStatistic}
    >
      <StatisticContent statistic={currentBottomStatistic.statistic} />
    </BottomDrawer>
  );
};

export default StaticticBottomDrawer;