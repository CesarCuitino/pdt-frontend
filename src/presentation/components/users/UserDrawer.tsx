import { Space } from 'antd';
import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import CustomDrawerLeft from '@/presentation/components/drawers/CustomDrawerLeft';
import { User } from '@/modules/user/domain/User';
import UserCard from './UserCard';

interface UsersDrawerProps {
  users: User[];
}

const UserDrawer: React.FC<UsersDrawerProps> = ({users}) => {
  const { openDrawers, toggleDrawer } = useDrawerStore();

  return (
    <CustomDrawerLeft id="user-drawer-left" open={openDrawers.user} onClose={() => toggleDrawer(DrawersEnum.Usuario)}>
      <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
        {users && users.map((user) => <UserCard key={user.id} user={user}/>)}
      </Space>
    </CustomDrawerLeft>
  );
};

export default UserDrawer;