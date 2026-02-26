import { useRequests } from "../context/RequestContext";
import RequestCard from "./RequestCard";

const currentUser = "Agent A";

export default function OperatorView() {
  const { requests, startRequest, completeRequest } = useRequests();

  const myRequests = requests.filter(
    r => r.assignedAgent === currentUser
  );

  return (
    <div className="space-y-3">
      {myRequests.map(req => (
        <div key={req.id} className="bg-white p-4 rounded-xl shadow">
          <RequestCard request={req} />

          <div className="mt-3">
            {req.state === "PENDING" && (
              <button
                className="bg-blue-500 text-white px-3 py-1 rounded"
                onClick={() => startRequest(req.id)}
              >
                Start
              </button>
            )}

            {req.state === "ACTIVE" && (
              <button
                className="bg-green-500 text-white px-3 py-1 rounded"
                onClick={() => completeRequest(req.id)}
              >
                Mark Complete
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}