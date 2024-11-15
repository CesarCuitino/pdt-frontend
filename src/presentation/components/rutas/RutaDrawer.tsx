import { Empty, Space} from 'antd';
import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import CustomDrawerLeft from '@/presentation/components/drawers/CustomDrawerLeft';
import { Ruta } from '@/modules/ruta/domain/Ruta';
import RutaCard from '@/presentation/components/rutas/RutaCard';
import { useAuthStore } from '@/stores/auth.store';
import { isUserRoleTerreno } from '@/presentation/utils/role.utils';

const RutaDrawer: React.FC<{rutas: Ruta[]}> = ({rutas}) => {
  const { openDrawers, toggleDrawer } = useDrawerStore();
  const { authUser } = useAuthStore();
  const emptyMessage = isUserRoleTerreno({user:authUser}) ? "No tiene Rutas asignadas" : "No hay Rutas";

  return (
    <CustomDrawerLeft id="ruta-drawer-left" open={openDrawers.ruta} onClose={() => toggleDrawer(DrawersEnum.Ruta)}>
      <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
        {rutas.length > 0 
          ? rutas.map((ruta, idx) => (<RutaCard key={idx} ruta={ruta} />)) 
          : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={emptyMessage} />}
      </Space>
    </CustomDrawerLeft>
  );
};

export default RutaDrawer;