import React from 'react';
import { Modal, Flex, Avatar, Form, Input } from 'antd';
import { FiUser } from 'react-icons/fi';
import { printRole } from '@/presentation/utils/role.utils';
import { useResponsive } from '@/hooks/useResponsive';
import { useAuthStore } from '@/stores/auth.store';

interface UserProfileModalProps {
  showPerfil: boolean;
  handleModalPerfilOk: () => void;
  handleModalPerfilCancel: () => void;
}

const UserProfileModal: React.FC<UserProfileModalProps> = ({
  showPerfil,
  handleModalPerfilOk,
  handleModalPerfilCancel
}) => {
  const authUser = useAuthStore.getState().authUser;
  if (!authUser) {
    return null;
  }
  const [form] = Form.useForm();
  const {lg} = useResponsive();

  return (
    <Modal width={lg ? 742 : 520} title="PERFIL" open={showPerfil} onOk={handleModalPerfilOk} okText="Guardar" onCancel={handleModalPerfilCancel}>
      <Flex vertical gap="middle" style={{padding: lg ? "0 64px 64px 64px" : "0"}}>
      <Flex justify="center" align="center" gap="middle">
        <Avatar size={120} icon={<FiUser />} style={{ backgroundColor: '#94a3b8' }} />
      </Flex>
      <Form 
        form={form}
        layout="vertical"
        initialValues={{
          rol: printRole(authUser.roles),
          nombre: authUser.nombre,
          apellido_paterno: authUser.apellido_paterno,
          apellido_materno: authUser.apellido_materno,
          rut: authUser.rut,
          cargo: authUser.cargo,
          email: authUser.email,
          password: "",
          confirmPassword: "",
        }}
      >
        <Form.Item label="Rol" name="rol">
          <Input disabled/>
        </Form.Item>
        <Form.Item label="Nombre" name="nombre">
          <Input />
        </Form.Item>
        <Form.Item label="Apellido Paterno" name="apellido_paterno">
          <Input />
        </Form.Item>
        <Form.Item label="Apellido Materno" name="apellido_materno">
          <Input />
        </Form.Item>
        <Form.Item label="Correo electrónico" name="email">
          <Input disabled />
        </Form.Item>
        <Form.Item label="RUT" name="rut">
          <Input />
        </Form.Item>
        <Form.Item label="Cargo" name="cargo">
          <Input />
        </Form.Item>
        <Form.Item label="Cambiar contraseña" name="password">
          <Input.Password placeholder="Nueva contraseña" />
        </Form.Item>
        <Form.Item label="Confirmar contraseña" name="confirmPassword">
          <Input.Password placeholder="Confirmar nueva contraseña" />
        </Form.Item>
      </Form>
      </Flex>
    </Modal>
  );
};

export default UserProfileModal;