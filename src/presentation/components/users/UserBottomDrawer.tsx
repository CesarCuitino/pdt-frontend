import React, { useState } from 'react';
import { Button } from 'antd';
import { useDrawerStore } from '@/stores/drawer.store';
import UserContent from './UserContent';
import UserEditModal from './UserEditModal';
import BottomDrawer from '../drawers/BottomDrawer';

const UserBottomDrawer: React.FC = () => {
  const { currentBottomUser, setCurrentBottomUser } = useDrawerStore();
  const [showModal, setShowModal] = useState(false);
  const handleModalOk = () => {
    setShowModal(false);
  };
  const handleModalCancel = () => {
    setShowModal(false);
  };
  return (
    <BottomDrawer
      currentBottom={currentBottomUser}
      setCurrentBottom={setCurrentBottomUser}
      extra={
        <Button variant="outlined" onClick={()=>{setShowModal(true)}}>
          Editar
        </Button>
      }
    >
      <UserContent user={currentBottomUser.user} />
      <UserEditModal showModal={showModal} handleModalOk={handleModalOk} handleModalCancel={handleModalCancel} />
    </BottomDrawer>
  );
};

export default UserBottomDrawer;
