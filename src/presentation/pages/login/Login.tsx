import { Button, Flex, Form, Grid, Input, Select, theme, Typography } from "antd";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { snackbar } from "@/shared/utils/snackbarManager";

const { useToken } = theme;
const { useBreakpoint } = Grid;
const { Title } = Typography;

interface FormValues {
  email: string;
  password: string;
}

export default function Login() {
  console.log("Login");
  const { handleLogin, isLoading, authUser } = useAuth();
  const { token } = useToken();
  const screens = useBreakpoint();
  const [form] = Form.useForm<FormValues>();

  const onFinish = async (values: FormValues) => {
    const { email, password } = values;
    // Si falla, el error sera manejado por Axios Interceptor
    // Firma un contrato con Backend para que devuelve un objeto { status, message }
    const response = await handleLogin(email, password);
    console.log("response",response);
    if (response.message) {
      snackbar.toast(response.message,response.status)
    }
  };

  const styles = {
    container: {
      margin: "0 auto",
      padding: screens.md
        ? `${token.paddingXL}px`
        : `${token.sizeXXL}px ${token.padding}px`,
      width: "380px",
    },
    footer: {
      marginTop: token.marginLG,
      textAlign: "center",
      width: "100%",
    },
    forgotPassword: {
      float: "right",
    },
    header: {
      marginBottom: token.marginXL,
    },
    section: {
      alignItems: "center",
      backgroundColor: token.colorBgContainer,
      display: "flex",
      height: screens.sm ? "100vh" : "auto",
      padding: screens.md ? `${token.sizeXXL}px 0px` : "0px",
    },
    text: {
      color: token.colorTextSecondary,
    },
    title: {
      fontSize: screens.md ? token.fontSizeHeading2 : token.fontSizeHeading3,
      marginBottom: token.marginXL
    },
  };

  const handleRoleChange = (value: string) => {
    let email = '';
    let password = '';

    switch (value) {
      case 'terreno':
        email = 'terreno1@test.com';
        password = 'password';
        break;
      case 'oficina':
        email = 'oficina1@test.com';
        password = 'password';
        break;
      case 'admin':
        email = 'admin@test.com';
        password = 'password';
        break;
    }

    form.setFieldsValue({ email, password });
  };

  if (authUser !== null) {
    return <Navigate to={"/"} />;
  }

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <Title style={styles.title}>Log in</Title>
          <Select onChange={handleRoleChange} placeholder="Seleccione rol de prueba" style={{ width: "100%" }}>
            <Select.Option value="terreno">Terreno</Select.Option>
            <Select.Option value="oficina">Oficina</Select.Option>
            <Select.Option value="admin">Administrador</Select.Option>
          </Select>
        </div>
        <Form
          name="form_login"
          form={form}
          onFinish={onFinish}
          layout="vertical"
          requiredMark="optional"
        >
          <Form.Item
            name="email"
            rules={[
              {
                type: "email",
                required: true,
                message: "Ingrese su email",
              },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Email" />
          </Form.Item>
          <Form.Item
            name="password"
            rules={[
              {
                required: true,
                message: "Ingrese su password",
              },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              type="password"
              placeholder="Password"
            />
          </Form.Item>
          <Form.Item>
            {/*<Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Recordarme</Checkbox>
            </Form.Item>*/}
            <Flex justify="space-between">
              <Link to="/recuperar-password">Recuperar password</Link>
            </Flex>
          </Form.Item>
          <Form.Item style={{ marginBottom: "0px" }}>
            <Button
              block={true}
              type="primary"
              htmlType="submit"
              role="button"
              loading={isLoading}
            >
              Log in
            </Button>
          </Form.Item>
        </Form>
      </div>
    </section>
  );
}
