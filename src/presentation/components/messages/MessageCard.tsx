import React from 'react';
import { Card, Divider, Space, Button } from 'antd';
import MessageResume from './MessageResume';
import { Message } from '@/modules/messages/domain/Message';
import { useDrawerStore } from '@/stores/drawer.store';

interface MessageCardProps {
  message: Message;
}

const MessageCard: React.FC<MessageCardProps> = ({
  message
}) => {
  const { setOpenMessagesDrawer, setCurrentBottomMessage } = useDrawerStore();
  return (
    <Card hoverable>
      <MessageResume message={message} />
      <Divider />
      <Space direction="horizontal" size="middle" style={{ display: "flex" }}>
        <Button
          type="primary"
          onClick={() => {
            setOpenMessagesDrawer(false);
            setCurrentBottomMessage({message: message, isOpen: true, zIndex: 1000});
          }}
        >
          Ver
        </Button>
      </Space>
    </Card>
  );
};

export default MessageCard;