import { Request } from "../types/request";
import RequestCard from "./RequestCard";

export default function RequestList({
  requests,
}: {
  requests: Request[];
}) {
  return (
    <div className="space-y-3">
      {requests.map((req) => (
        <RequestCard key={req.id} request={req} />
      ))}
    </div>
  );
}