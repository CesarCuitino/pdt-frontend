import { Card, Divider, Space, Button } from 'antd';
import UserResume from './UserResume';
import { User } from '@/modules/user/domain/User';
import { DrawersEnum, useDrawerStore } from "@/stores/drawer.store";

interface UserCardProps {
  user: User;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const { toggleDrawer, setBottomComponent } = useDrawerStore();
  return (
    <Card key={user.id} hoverable>
      <UserResume user={user} />
      <Divider />
      <Space direction="horizontal" size="middle" style={{ display: "flex" }}>
        <Button
          type="primary"
          onClick={() => {
            toggleDrawer(DrawersEnum.Usuario);
            setBottomComponent(DrawersEnum.Usuario, { data: user, isOpen: true, zIndex: 1000 });
          }}
        >
          Gestionar RRHH
        </Button>
      </Space>
    </Card>
  );
};

export default UserCard;