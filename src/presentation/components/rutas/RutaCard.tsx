import React from 'react';
import { Button, Card, Divider } from 'antd';
import { Ruta } from '@/modules/ruta/domain/Ruta';
import RutaResume from './RutaResume';

interface RutaCardProps {
  ruta: Ruta;
  modo_gestion?: boolean;
  onRemove?: (rutaId: string) => void;
}

const RutaCard: React.FC<RutaCardProps> = ({ ruta, modo_gestion, onRemove }) => {
  return (
    <Card hoverable>
      <RutaResume ruta={ruta} />
      <Divider />
      {modo_gestion && (
        <Button color="danger" variant="outlined" onClick={()=>onRemove && onRemove(ruta.id)}>Quitar</Button>
      )}
    </Card>
  );
};

export default RutaCard;
