import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import StatisticContent from './StatisticContent';
import BottomDrawer from '../drawers/BottomDrawer';

const StaticticBottomDrawer: React.FC = () => {
  const { bottomComponents, setBottomComponent } = useDrawerStore();

  return (
    <BottomDrawer
      id="statistic-drawer-bottom"
      currentBottom={bottomComponents.statistic}
      setCurrentBottom={(bottomComponent) => setBottomComponent(DrawersEnum.Estadisticas, bottomComponent)}
      onClose={() => setBottomComponent(DrawersEnum.Estadisticas, { ...bottomComponents.statistic, data: null, isOpen: false })}
    >
      <StatisticContent statistic={bottomComponents.statistic.data} />
    </BottomDrawer>
  );
};

export default StaticticBottomDrawer;