import { Tag, Typography, Space } from "antd";
import { GravedadEnum, Hallazgo } from "@/modules/hallazgo/domain/Hallazgo";
import { useEffect, useState, type FC } from "react";
import { formatDate } from "@/shared/utils/formatDate";
import { UserService } from "@/services";
import { User } from "@/modules/user/domain/User";
import UserStatus from "../users/UserStatus";
import { useAuthStore } from "@/stores/auth.store";
import { isUserRoleAdminOrOficina } from "@/presentation/utils/role.utils";

interface HallazgoResumeProps {
  hallazgo: Hallazgo;
}

const { Text, Title } = Typography;

const getTagColor = (gravedad: GravedadEnum) => {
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

const HallazgoResume: FC<HallazgoResumeProps> = ({ hallazgo }) => {

  const [hallazgoUser, setHallazgoUser] = useState<User | null>(null);
  //const authUser = useAuthStore((state) => state.authUser) as User;
  const { authUser } = useAuthStore() as { authUser: User };
  useEffect(() => {
    const fetchUser = async () => {
      if (hallazgo.id_responsable) {
        const user = await UserService.getById(hallazgo.id_responsable as string);
        //console.log("user:",user)
        setHallazgoUser(user);
      }
    };
    fetchUser();
  }, [hallazgo.id_responsable]);

  return (
    <>
      <Tag color={getTagColor(hallazgo.gravedad)}>{hallazgo.gravedad}</Tag>
      <Tag color="blue">{hallazgo.ruta.nombre}</Tag>
      <Title level={3}>{hallazgo.nombre}</Title>
      <Space direction="vertical" size="small" style={{ display: "flex" }}>
        <Text>{hallazgo.aspecto_fiscalizacion}</Text>
        <Space><Text>{hallazgo.estado_gestion}</Text>|<Text>{formatDate(hallazgo.fecha_limite)}</Text></Space>
        <Text>{hallazgoUser?.nombre}</Text>
        {isUserRoleAdminOrOficina({user:authUser}) &&
        hallazgoUser && <UserStatus user={hallazgoUser} />
      }
      </Space>
    </>
  );
};

export default HallazgoResume;
