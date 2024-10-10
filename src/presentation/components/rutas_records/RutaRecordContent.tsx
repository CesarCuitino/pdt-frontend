import { RutaRecord } from "@/modules/ruta_record/domain/RutaRecord";
import { type FC } from "react";
import RutaRecordResume from "./RutaRecordResume";
import { useResponsive } from "@/hooks/useResponsive";

interface RutaRecordContentProps {
  rutaRecord: RutaRecord | null;
}

const RutaRecordContent: FC<RutaRecordContentProps> = ({ rutaRecord }) => {
  if (!rutaRecord) return <></>;
  const {lg} = useResponsive();
  return <div style={{padding: lg ? "0 64px 64px 64px" : "0"}}>
      <RutaRecordResume rutaRecord={rutaRecord} />
  </div>;
};

export default RutaRecordContent;
