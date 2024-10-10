import { useResponsive } from "@/hooks/useResponsive";
import { Message } from "@/modules/messages/domain/Message";
import { Button, Divider, Space, Tag, Typography } from "antd";
import { type FC } from "react";

interface MessageProps {
  message: Message | null;
}

const MessageContent: FC<MessageProps> = ({ message }) => {
  if (!message) return <></>;
  const { Text, Title } = Typography;
  const {lg} = useResponsive();
  return <div style={{padding: lg ? "0 64px 64px 64px" : "0"}}>
  <Tag color='blue' bordered={false}>{message.tag}</Tag>
            <Title level={4}>{message.title}</Title>
            <Text>{message.content}</Text>
            <Divider />
            <Space direction="horizontal" size="middle" style={{ display: "flex" }}>
              <Button
                type="primary"
                onClick={() => {}}
              >
                Ir a ficha
              </Button>
            </Space>
  </div>;
};

export default MessageContent;
