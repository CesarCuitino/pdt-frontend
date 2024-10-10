import { useDrawerStore } from '@/stores/drawer.store';
import MessageContent from './MessageContent';
import BottomDrawer from '../drawers/BottomDrawer';

const MessageBottomDrawer: React.FC = () => {
  const { currentBottomMessage, setCurrentBottomMessage } = useDrawerStore();

  return (
    <BottomDrawer 
      currentBottom={currentBottomMessage}
      setCurrentBottom={setCurrentBottomMessage}
    >
      <MessageContent message={currentBottomMessage.message} />
    </BottomDrawer>
  );
};

export default MessageBottomDrawer;
