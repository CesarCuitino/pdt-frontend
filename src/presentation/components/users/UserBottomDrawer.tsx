import React, { useState } from 'react';
import { Button } from 'antd';
import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import UserContent from './UserContent';
import UserEditModal from './UserEditModal';
import BottomDrawer from '../drawers/BottomDrawer';

const UserBottomDrawer: React.FC = () => {
  const { bottomComponents, setBottomComponent } = useDrawerStore();
  const [showModal, setShowModal] = useState(false);
  const handleModalOk = () => {
    setShowModal(false);
  };
  const handleModalCancel = () => {
    setShowModal(false);
  };
  return (
    <BottomDrawer
      id="user-bottom-drawer"
      currentBottom={bottomComponents.user}
      setCurrentBottom={(bottomComponent) => setBottomComponent(DrawersEnum.Usuario, bottomComponent)}
      onClose={() => setBottomComponent(DrawersEnum.Usuario, { ...bottomComponents.user, data: null, isOpen: false })}
      extra={
        <Button variant="outlined" onClick={()=>{setShowModal(true)}}>
          Editar
        </Button>
      }
    >
      <UserContent user={bottomComponents.user.data} />
      <UserEditModal showModal={showModal} handleModalOk={handleModalOk} handleModalCancel={handleModalCancel} />
    </BottomDrawer>
  );
};

export default UserBottomDrawer;
