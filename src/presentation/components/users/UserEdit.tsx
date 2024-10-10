import React, { useState } from 'react';
import { Form, Select, Input, Button } from 'antd';
import { ROLES } from '@/modules/user/domain/User';

interface UserEditProps {
  user: {
    roles: string;
    nombre: string;
    email: string;
    rut: string;
  };
  onSubmit: (values: any) => void;
}

const UserEdit: React.FC<UserEditProps> = ({ user, onSubmit }) => {
  const [isOpenSelectRole, setIsOpenSelectRole] = useState(false);

  const toggleIsOpenSelectRole = () => {
    setIsOpenSelectRole(!isOpenSelectRole);
  };

  return (
    <Form onFinish={onSubmit} initialValues={user}>
      <Form.Item label="Rol" name="rol">
        <Select onClick={toggleIsOpenSelectRole} open={isOpenSelectRole}>
          <Select.Option value={ROLES.Admin}>Administrador</Select.Option>
          <Select.Option value={ROLES.Oficina}>Oficina</Select.Option>
          <Select.Option value={ROLES.Terreno}>Terreno</Select.Option>
        </Select>
      </Form.Item>
      <Form.Item label="Nombre" name="nombre">
        <Input />
      </Form.Item>
      <Form.Item label="Correo electrónico" name="email">
        <Input type="email" />
      </Form.Item>
      <Form.Item label="Rut" name="rut">
        <Input />
      </Form.Item>
      
      <Form.Item>
        <Button type="primary" htmlType="submit">
          Guardar cambios
        </Button>
      </Form.Item>
    </Form>
  );
};

export default UserEdit;