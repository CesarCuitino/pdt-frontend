import { useResponsive } from "@/hooks/useResponsive";
import { Typography } from "antd";
import { type FC } from "react";

interface StatisticProps {
  statistic: any;
}

const StatisticContent: FC<StatisticProps> = ({statistic}) => {
  console.log("statistic", statistic);
  const {lg} = useResponsive();
  const { Title } = Typography;
  return <div style={{padding: lg ? "0 64px 64px 64px" : "0"}}>
       <Title level={4}>Estadísticas</Title>
  </div>;
};

export default StatisticContent;
