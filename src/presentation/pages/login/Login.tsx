import { Button, Form, Grid, Input, theme, Typography } from "antd";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { useAuth } from "@/application/hooks/auth.ts";
import { useAppSelector } from "@/application/hooks/redux.ts";

const { useToken } = theme;
const { useBreakpoint } = Grid;
const { Text, Title } = Typography;

interface FormValues {
  email: string;
  password: string;
}

export default function Login() {
  const { handleLogin, isLoading } = useAuth();
  const { token } = useToken();
  const screens = useBreakpoint();

  const onFinish = async (values: FormValues) => {
    console.log("Campos recibidos: ", values);
    const { email, password } = values;
    // Si falla, el error sera manejado por Axios Interceptor
    // Firma un contrato con Backend para que devuelve un objeto { status, message }
    const response = await handleLogin(email, password);
    console.log("onFinish response", response);
    console.log("onFinish end");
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
    },
  };

  const { user } = useAppSelector((state) => state.user);
  console.log("user en Login", user);

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <Title style={styles.title}>Log in</Title>
          <Text style={styles.text}>
            Email: terreno@test.com, Password: password
          </Text>
        </div>
        <Form
          name="form_login"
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
            <Link to="/recuperar-password">Recuperar password</Link>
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
