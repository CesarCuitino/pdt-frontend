export type TypeWithKey<T> = { [key: string]: T };

export enum STATUS {
  Success = "success",
  Error = "error",
  Info = "info",
  Warning = "warning",
  Loading = "loading"
}

export type StatusOptions =
  | "success"
  | "error"
  | "info"
  | "warning"
  | undefined;

export enum TOKEN {
  ACCESS = "pdt_access_token",
  REFRESH = "pdt_refresh_token",
}

export interface StandardResponse {
  status: StatusOptions;
  message?: string;
}
