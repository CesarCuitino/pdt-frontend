import { Space } from 'antd';
import { useDrawerStore } from '@/stores/drawer.store';
import CustomDrawerLeft from '@/presentation/components/drawers/CustomDrawerLeft';
import { User } from '@/modules/user/domain/User';
import UserCard from './UserCard';

interface UsersDrawerProps {
  users: User[];
}

const UserDrawer: React.FC<UsersDrawerProps> = ({users}) => {
  const { openUsersDrawer, toggleUsersDrawer } = useDrawerStore();

  return (
    <CustomDrawerLeft open={openUsersDrawer} onClose={toggleUsersDrawer}>
      <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
        {users && users.map((user) => <UserCard key={user.id} user={user}/>)}
      </Space>
    </CustomDrawerLeft>
  );
};

export default UserDrawer;