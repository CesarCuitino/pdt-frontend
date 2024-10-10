export type TypeWithKey<T> = { [key: string]: T };

export enum STATUS {
  Success = "success",
  Error = "error",
  Info = "info",
  Warning = "warning",
  Loading = "loading",
  Default = "default",
}

export type StatusOptions =
  | "success"
  | "error"
  | "info"
  | "warning"
  | "default"
  | undefined;

export enum TOKEN {
  ACCESS = "pdt_access_token",
  REFRESH = "pdt_refresh_token",
}

export interface StandardResponse {
  status: StatusOptions;
  message?: string;
}
