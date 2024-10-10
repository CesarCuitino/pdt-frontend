import { Button, Flex, Form, Grid, Input, theme, Typography } from "antd";
import { MailOutlined } from "@ant-design/icons";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { SnackbarUtilities } from "@/shared/utils/snackbarManager";

const { useToken } = theme;
const { useBreakpoint } = Grid;
const { Title } = Typography;

interface FormValues {
  email: string;
}

export default function RecuperarPassword() {
  const { handleRecoverPassword, isLoading, authUser } = useAuth();
  const { token } = useToken();
  const screens = useBreakpoint();

  const onFinish = async (values: FormValues) => {
    const { email } = values;
    // Si falla, el error sera manejado por Axios Interceptor
    // Firma un contrato con Backend para que devuelve un objeto { status, message }
    const response = await handleRecoverPassword(email);
    if (response.message) {
      SnackbarUtilities.toast(response.message,response.status)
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
    },
  };

  if (authUser !== null) {
    return <Navigate to={"/"} />;
  }

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.header}>
          <Title style={styles.title}>Recuperar password</Title>
        </div>
        <Form
          name="form_recuperar_password"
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
          <Form.Item>
            {/*<Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Recordarme</Checkbox>
            </Form.Item>*/}
            <Flex justify="space-between">
              {/*<Link to="/register">Registrarse</Link>*/}
              <Link to="/login">Log in</Link>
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
              Recuperar password
            </Button>
          </Form.Item>
        </Form>
      </div>
    </section>
  );
}
