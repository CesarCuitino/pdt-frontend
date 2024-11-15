import { DrawersEnum, useDrawerStore } from '@/stores/drawer.store';
import MessageContent from './MessageContent';
import BottomDrawer from '../drawers/BottomDrawer';

const MessageBottomDrawer: React.FC = () => {
  const { bottomComponents, setBottomComponent } = useDrawerStore();

  return (
    <BottomDrawer
      id="message-drawer-bottom"
      currentBottom={bottomComponents.message}
      setCurrentBottom={(bottomComponent) => setBottomComponent(DrawersEnum.Mensaje, bottomComponent)}
      onClose={() => setBottomComponent(DrawersEnum.Mensaje, { ...bottomComponents.message, data: null, isOpen: false })}
    >
      <MessageContent message={bottomComponents.message.data} />
    </BottomDrawer>
  );
};

export default MessageBottomDrawer;