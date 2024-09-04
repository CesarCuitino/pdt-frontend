export interface PendingOperationType {}

export interface PendingOperation {
  id: number;
  type: "update";
  data: any;
}
