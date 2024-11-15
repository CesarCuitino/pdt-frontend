import React from 'react';
import { User } from '@/modules/user/domain/User';
import { Avatar, Badge, Flex, Typography } from 'antd';
import { FiUser } from 'react-icons/fi';
import UserStatus from './UserStatus';
import { isUserRoleTerreno } from '@/presentation/utils/role.utils';

interface UserResumeProps {
  user: User;
}

const { Text, Title } = Typography;

const UserResume: React.FC<UserResumeProps> = ({ user }) => {
  
  if (!user) return null;

  return (
    <Flex align="top" gap="middle">
      <Badge dot color={user.is_online ? 'green' : 'red'} data-testid="online-indicator">
        <Avatar src={user.foto} icon={<FiUser />} size={44} />
      </Badge>
      <Flex vertical>
        <Title level={3}>{user.nombre}</Title>
        <Text style={{marginBottom:"0.5rem"}}>Info que se determine como útil</Text>
        {isUserRoleTerreno({user:user}) && <UserStatus user={user} alt={true} />}
      </Flex>
    </Flex>
  );
};

export default UserResume;
