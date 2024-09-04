export type TypeWithKey<T> = { [key: string]: T };

export enum STATUS {
  Success = "success",
  Error = "error",
  Info = "info",
  Warning = "warning",
  Loading = "loading",
}
