import { useSnackbar, VariantType } from "notistack";
import React from "react";
import { STATUS } from "@/shared/types";

let useSnackbarRef: ReturnType<typeof useSnackbar>;

export const SnackbarUtilitiesConfigurator: React.FC = () => {
  useSnackbarRef = useSnackbar();
  return null;
};

export const SnackbarUtilities = {
  toast(msg: string, variant: VariantType = "default") {
    useSnackbarRef.enqueueSnackbar(msg, {
      variant: variant,
    });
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
