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
  const { bottomComponents } = useDrawerStore();
  const [form] = Form.useForm();
  const {lg} = useResponsive();
  useEffect(() => {
    if (bottomComponents.user.data) {
      form.setFieldsValue({
        rol: printRole(bottomComponents.user.data.roles),
        nombre: bottomComponents.user.data.nombre,
        apellido_paterno: bottomComponents.user.data.apellido_paterno,
        apellido_materno: bottomComponents.user.data.apellido_materno,
        rut: bottomComponents.user.data.rut,
        cargo: bottomComponents.user.data.cargo,
        email: bottomComponents.user.data.email,
        password: "",
        confirmPassword: "",
      });
    }
  }, [bottomComponents.user.data, form]);

  if (!bottomComponents.user.data) return null;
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
          rol: printRole(bottomComponents.user.data.roles),
          nombre: bottomComponents.user.data.nombre,
          apellido_paterno: bottomComponents.user.data.apellido_paterno,
          apellido_materno: bottomComponents.user.data.apellido_materno,
          rut: bottomComponents.user.data.rut,
          cargo: bottomComponents.user.data.cargo,
          email: bottomComponents.user.data.email,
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