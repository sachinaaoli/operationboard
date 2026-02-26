export type RequestState =
  | "PENDING"
  | "ACTIVE"
  | "COMPLETED"
  | "CANCELLED";

export interface Request {
  id: string;
  state: RequestState;
  assignedAgent: string;
  lastUpdated: number;
  cancelReason?: string;
}