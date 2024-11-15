import { Card } from "antd";
import { Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";
import type { FC } from "react";
import HallazgoCardContent from "./HallazgoCardContent";
interface HallazgoCardProps {
  hallazgo: Hallazgo;
  showMapButton?: boolean;
  modo_gestion?: boolean;
  onRemove?: (hallazgoId: string) => void;
}

const HallazgoCard: FC<HallazgoCardProps> = ({
  hallazgo,
  showMapButton = true,
  modo_gestion,
  onRemove
}) => {

  return (
    <Card
      data-testid="hallazgo-card"
      hoverable
      cover={<img alt="example" src="https://placehold.co/330x150" />}
    >
      <HallazgoCardContent hallazgo={hallazgo} showMapButton={showMapButton} modo_gestion={modo_gestion || false} onRemove={onRemove} />
    </Card>
  );
};

export default HallazgoCard;
