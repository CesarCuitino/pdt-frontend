import { Empty, Space } from 'antd';
import { useDrawerStore } from '@/stores/drawer.store';
import { Message } from '@/modules/messages/domain/Message';
import CustomDrawerLeft from '@/presentation/components/drawers/CustomDrawerLeft';
import MessageCard from './MessageCard';

interface MessagesDrawerProps {
  messages: Message[];
}

const MessageDrawer: React.FC<MessagesDrawerProps> = ({ messages }) => {
  const { openMessagesDrawer, toggleMessagesDrawer } = useDrawerStore();

  return (
    <CustomDrawerLeft open={openMessagesDrawer} onClose={toggleMessagesDrawer}>
      <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
        {messages.length > 0 ? messages.map((message, idx) => <MessageCard key={idx} message={message} />) : <Empty description="No hay mensajes" image={Empty.PRESENTED_IMAGE_SIMPLE} />}
      </Space>
    </CustomDrawerLeft>
  );
};

export default MessageDrawer;