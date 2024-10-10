import React, { useEffect } from 'react';
import { Modal, Flex, Avatar, Form, Input } from 'antd';
import { FiUser } from 'react-icons/fi';
import { printRole } from '@/presentation/utils/role.utils';
import { useResponsive } from '@/hooks/useResponsive';
import { useDrawerStore } from '@/stores/drawer.store';

interface UserEditModalProps {
  showModal: boolean;
  handleModalOk: () => void;
  handleModalCancel: () => void;
}

const UserEditModal: React.FC<UserEditModalProps> = ({
  showModal,
  handleModalOk,
  handleModalCancel
}) => {
  const currentBottomUser = useDrawerStore((state) => state.currentBottomUser);
  const [form] = Form.useForm();
  const {lg} = useResponsive();
  useEffect(() => {
    if (currentBottomUser.user) {
      form.setFieldsValue({
        rol: printRole(currentBottomUser.user.roles),
        nombre: currentBottomUser.user.nombre,
        apellido_paterno: currentBottomUser.user.apellido_paterno,
        apellido_materno: currentBottomUser.user.apellido_materno,
        rut: currentBottomUser.user.rut,
        cargo: currentBottomUser.user.cargo,
        email: currentBottomUser.user.email,
        password: "",
        confirmPassword: "",
      });
    }
  }, [currentBottomUser.user, form]);

  if (!currentBottomUser.user) return null;
  return (
    <Modal width={lg ? 742 : 520} title="EDITAR USUARIO" open={showModal} onOk={handleModalOk} okText="Guardar" onCancel={handleModalCancel}>
      <div style={{padding: lg ? "0 64px 64px 64px" : "0"}}>
      <Flex justify="center" align="center" gap="middle">
        <Avatar size={80} icon={<FiUser />} />
      </Flex>
      <Form 
        form={form}
        layout="vertical"
        initialValues={{
          rol: printRole(currentBottomUser.user.roles),
          nombre: currentBottomUser.user.nombre,
          apellido_paterno: currentBottomUser.user.apellido_paterno,
          apellido_materno: currentBottomUser.user.apellido_materno,
          rut: currentBottomUser.user.rut,
          cargo: currentBottomUser.user.cargo,
          email: currentBottomUser.user.email,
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
          <Input />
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
      </div>
    </Modal>
  );
};

export default UserEditModal;