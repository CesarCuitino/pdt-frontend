import { Button, Space, Typography } from 'antd';

const { Text } = Typography;

interface HallazgoReubicacionControlsProps {
  latitude?: number;
  longitude?: number;
  isReubicacionActive: boolean;
  onReubicar: () => void;
  onSaveGeolocation: () => void;
}

const HallazgoReubicacionControls: React.FC<HallazgoReubicacionControlsProps> = ({ latitude, longitude, isReubicacionActive, onReubicar, onSaveGeolocation }) => {
  const formatCoordinate = (value?: number): string => 
    value?.toFixed(6) ?? '0';

  return (
    <Space>
      <Text>{formatCoordinate(latitude)}</Text> / 
      <Text>{formatCoordinate(longitude)}</Text>
      <Button data-testid="reubicar-button" onClick={onReubicar}>
        {isReubicacionActive ? "Cancelar" : "Reubicar"}
      </Button>
      {isReubicacionActive && 
      <Button data-testid="guardar-button" onClick={onSaveGeolocation}>
        Guardar
      </Button>}
    </Space>
  );
};

export default HallazgoReubicacionControls;