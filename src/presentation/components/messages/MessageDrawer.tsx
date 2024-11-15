import { Empty, Space } from 'antd';
import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import { Message } from '@/modules/messages/domain/Message';
import CustomDrawerLeft from '@/presentation/components/drawers/CustomDrawerLeft';
import MessageCard from './MessageCard';

interface MessagesDrawerProps {
  messages: Message[];
}

const MessageDrawer: React.FC<MessagesDrawerProps> = ({ messages }) => {
  const { openDrawers, toggleDrawer } = useDrawerStore();

  return (
    <CustomDrawerLeft id="message-drawer-left" open={openDrawers.message} onClose={() => toggleDrawer(DrawersEnum.Mensaje)}>
      <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
        {messages.length > 0 ? messages.map((message, idx) => <MessageCard key={idx} message={message} />) : <Empty description="No tiene mensajes" image={Empty.PRESENTED_IMAGE_SIMPLE} />}
      </Space>
    </CustomDrawerLeft>
  );
};

export default MessageDrawer;