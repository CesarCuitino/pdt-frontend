import React, { useState } from 'react';
import { Flex, Dropdown, Divider, Space, Button, Avatar, Typography, theme } from 'antd';
import { FiUser, FiLogOut } from 'react-icons/fi';
import { useResponsive } from '@/hooks/useResponsive';
import { useAuth } from '@/hooks/useAuth';
import { isUserRoleAdminOrOficina, printRole } from '@/presentation/utils/role.utils';
import UserProfileModal from './UserProfileModal';
import { User } from '@/modules/user/domain/User';
import HallazgoUploadModal from '../hallazgos/HallazgoUploadModal';

interface UserProfileProps {}

const { Text } = Typography;

const UserProfile: React.FC<UserProfileProps> = () => {

  const { handleLogout, authUser, isLoading } = useAuth() as { handleLogout: () => void, authUser: User, isLoading: boolean };
  const { useToken } = theme;
  const { token } = useToken();
  const { lg } = useResponsive();
  const [showPerfil, setShowPerfil ] = useState(false);
  const [showUploadHallazgos, setShowUploadHallazgos ] = useState(false);
  const contentStyle: React.CSSProperties = {
    backgroundColor: token.colorBgElevated,
    borderRadius: token.borderRadiusLG,
    boxShadow: token.boxShadowSecondary,
  };

  const menuStyle: React.CSSProperties = {
    boxShadow: 'none',
  };

  const handleShowPerfil = () => {
    setShowPerfil(true);
  }
  const handleModalPerfilOk = () => {
    setShowPerfil(false);
  };
  const handleModalPerfilCancel = () => {
    setShowPerfil(false);
  };

  const handleUploadHallazgos = () => {
    setShowUploadHallazgos(true);
  }
  const handleModalUploadHallazgosOk = () => {
    setShowUploadHallazgos(false);
  };
  const handleModalUploadHallazgosCancel = () => {
    setShowUploadHallazgos(false);
  };

  return (
    <>
        <UserProfileModal showPerfil={showPerfil} handleModalPerfilOk={handleModalPerfilOk} handleModalPerfilCancel={handleModalPerfilCancel} />
        <HallazgoUploadModal showModal={showUploadHallazgos} handleModalOk={handleModalUploadHallazgosOk} handleModalCancel={handleModalUploadHallazgosCancel} />
        <Flex gap="small" align="center">
        
        {lg && (
            <Flex vertical>
            <Text strong style={{ textAlign: "right", color: "#475569", fontWeight: "bold" }}>
                {authUser?.nombre}
            </Text>
            <Text type="secondary" strong style={{ textAlign: "right", marginTop: "-0.25rem", textTransform: "uppercase" }}>
                {printRole(authUser?.roles)}
            </Text>
            </Flex>
        )}
        <Dropdown 
            dropdownRender={(menu) => (
            <div style={contentStyle}>
                {React.cloneElement(menu as React.ReactElement, { style: menuStyle })}
                <Divider style={{ margin: 0 }} />
                <Space style={{ padding: 8 }}>
                <Button loading={isLoading} variant="solid" color="danger" icon={<FiLogOut />} type="primary" onClick={handleLogout}>
                    Salir
                </Button>
                </Space>
            </div>
            )}
            menu={{
            items: [
                {
                key: "2",
                label: <span style={{ width: "100%", display: "block" }} onClick={handleShowPerfil}>Perfil</span>,
                },
                ...(isUserRoleAdminOrOficina({user: authUser}) ? [{
                key: "3",
                    label: <span style={{ width: "100%", display: "block" }} onClick={handleUploadHallazgos}>Subir Excel de Hallazgos</span>,
                }] : [])
            ]
            }}
            placement="bottomRight"
            arrow
        >
            <Avatar
            className="hover:cursor-pointer"
            icon={<FiUser />}
            style={{ backgroundColor: '#94a3b8' }}
            size={lg ? 44 : 32}
            />
        </Dropdown>
        </Flex>
    </>
  );
};

export default UserProfile;