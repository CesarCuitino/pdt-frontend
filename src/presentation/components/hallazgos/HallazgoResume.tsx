import { Tag, Typography, Space } from "antd";
import { GravedadEnum, Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";
import { useEffect, useState, type FC } from "react";
import { formatDate } from "@/shared/utils/formatDate";
import { UserService } from "@/services";
import { ROLES, User } from "@/modules/user/domain/User";
import UserStatus from "../users/UserStatus";
import { useAuthStore } from "@/stores/auth.store";

interface HallazgoResumeProps {
  hallazgo: Hallazgo;
}

const { Text, Title } = Typography;

const HallazgoResume: FC<HallazgoResumeProps> = ({ hallazgo }) => {

  const [hallazgoUser, setHallazgoUser] = useState<User | null>(null);
  const authUser = useAuthStore((state) => state.authUser) as User;

  function getTagColor(gravedad: GravedadEnum) {
    switch (gravedad) {
      case GravedadEnum.Alta:
        return "red";
      case GravedadEnum.Media:
        return "orange";
      case GravedadEnum.Baja:
        return "warning";
      default:
        return "default";
    }
  }

  useEffect(() => {
    if (hallazgo.id_responsable) {
      const fetchUser = async () => {
        const user = await UserService.getById(hallazgo.id_responsable as number);
        setHallazgoUser(user);
      };
      fetchUser();
    }
  }, []);

  return (
    <>
      <Tag color={getTagColor(hallazgo.gravedad)}>{hallazgo.gravedad}</Tag>
      <Tag color="blue">{hallazgo.ruta.nombre}</Tag>
      <Title level={3}>{hallazgo.nombre}</Title>
      <Space direction="vertical" size="small" style={{ display: "flex" }}>
        <Text>{hallazgo.aspecto_fiscalizacion}</Text>
        <Space><Text>{hallazgo.estado_gestion}</Text>|<Text>{formatDate(hallazgo.fecha_limite)}</Text></Space>
        <Text>{hallazgoUser?.nombre}</Text>
        {(authUser.roles.includes(ROLES.Oficina) || authUser.roles.includes(ROLES.Admin)) &&
        hallazgoUser && <UserStatus user={hallazgoUser} />
      }
      </Space>
    </>
  );
};

export default HallazgoResume;
