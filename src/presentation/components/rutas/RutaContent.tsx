import { Ruta } from "@/modules/ruta/domain/Ruta";
import { type FC } from "react";
import RutaResume from "./RutaResume";
import { useResponsive } from "@/hooks/useResponsive";

interface RutaContentProps {
  ruta: Ruta | null;
}

const RutaContent: FC<RutaContentProps> = ({ ruta }) => {

  if (!ruta) return <></>;
  const {lg} = useResponsive();
  return <div style={{padding: lg ? "0 64px 64px 64px" : "0"}}>
      <RutaResume ruta={ruta} />
  </div>;
};

export default RutaContent;
