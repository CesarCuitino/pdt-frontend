import React from 'react';
import { Button, Card, Divider } from 'antd';
import { RutaRecord } from '@/modules/ruta_record/domain/RutaRecord';
import RutaRecordResume from './RutaRecordResume';

interface RutaRecordCardProps {
  rutaRecord: RutaRecord;
  modo_gestion?: boolean;
  onRemove?: (rutaId: number) => void;
}

const RutaRecordCard: React.FC<RutaRecordCardProps> = ({ rutaRecord, modo_gestion, onRemove }) => {
  return (
    <Card hoverable>
      <RutaRecordResume rutaRecord={rutaRecord} />
      <Divider />
      {modo_gestion && (
        <Button color="danger" variant="outlined" onClick={()=>onRemove && onRemove(rutaRecord.id)}>Quitar</Button>
      )}
    </Card>
  );
};

export default RutaRecordCard;
