import { Button, Divider, Space } from 'antd';
import { FiNavigation } from 'react-icons/fi';
import HallazgoResume from './HallazgoResume';
import { useAuthStore } from '@/stores/auth.store';
import { Hallazgo } from '@/modules/hallazgo/domain/Hallazgo';
import { isUserTerrenoInGestion } from '@/presentation/utils/role.utils';
import { useHallazgoActions } from './hooks/useHallazgoActions';
import { User } from '@/modules/user/domain/User';
import ErrorBoundary from '../ErrorBoundary';

interface HallazgoCardContentProps {
  hallazgo: Hallazgo;
  showMapButton?: boolean;
  modo_gestion?: boolean;
  onRemove?: (id: string) => void;
}

const HallazgoCardContent: React.FC<HallazgoCardContentProps> = ({
  hallazgo,
  showMapButton = true,
  modo_gestion = false,
  onRemove
}) => {
  //const authUser = useAuthStore((state) => state.authUser) as User;
  const { authUser } = useAuthStore() as { authUser: User };
  const { handleFichaClick, handleMapClick, handleIniciarGestion } = useHallazgoActions(hallazgo);

  const isGestionIniciada = authUser.id_hallazgo_gestion_iniciada === hallazgo.id;

  return (
    <>
      <ErrorBoundary fallback={<div>Error al cargar HallazgoCardContent</div>}>
        <HallazgoResume hallazgo={hallazgo} />
        <Divider />
        {<Space direction="horizontal" size="middle" style={{ display: "flex", flexWrap: "wrap" }}>
          <Button type="primary" onClick={handleFichaClick}>
            Ficha
          </Button>
          {showMapButton && (
            <Button type="default" onClick={handleMapClick}>
              Ver en mapa
            </Button>
          )}
          {modo_gestion && onRemove && (
            <Button
              danger
              onClick={() => onRemove(hallazgo.id)}
            >
              Quitar
            </Button>
          )}
          {isUserTerrenoInGestion({user: authUser, hallazgo}) && (
            <Button
              onClick={handleIniciarGestion}
              type={isGestionIniciada ? "default" : "primary"}
              danger={isGestionIniciada}
              icon={<FiNavigation />}
            >
              {isGestionIniciada ? "Terminar Gestión" : "Iniciar Gestión"}
            </Button>
          )}
        </Space>}
      </ErrorBoundary>
    </>
  );
};

export default HallazgoCardContent;