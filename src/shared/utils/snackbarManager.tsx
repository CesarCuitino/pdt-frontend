import { App } from 'antd';
import { MessageInstance, NoticeType } from 'antd/es/message/interface';
import { STATUS } from "@/shared/types";

//let useSnackbarRef: ReturnType<typeof App.useApp>;
let useSnackbarRef: MessageInstance;

export const SnackbarConfigurator: React.FC = () => {
  useSnackbarRef = App.useApp().message;
  return null;
};

export const snackbar = {
  toast(msg: string, type: NoticeType = STATUS.Info) {
    useSnackbarRef[type](msg);
  },
  success(msg: string) {
    this.toast(msg, STATUS.Success);
  },
  error(msg: string) {
    this.toast(msg, STATUS.Error);
  },
  info(msg: string) {
    this.toast(msg, STATUS.Info);
  },
  warning(msg: string) {
    this.toast(msg, STATUS.Warning);
  },
};