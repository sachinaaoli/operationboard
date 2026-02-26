import type { Request, RequestState } from "../types/request";

const stateStyles: Record<RequestState, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  ACTIVE: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

export default function RequestCard({
  request,
}: {
  request: Request;
}) {
  return (
    <div className="bg-white shadow rounded-xl p-4 flex justify-between items-start">
      {/* Left Side */}
      <div>
        <p className="font-semibold text-lg">{request.id}</p>

        <p className="text-sm text-gray-500">
          Agent: {request.assignedAgent}
        </p>

        <p className="text-xs text-gray-400">
          Updated:{" "}
          {new Date(request.lastUpdated).toLocaleTimeString()}
        </p>

        {/* Show cancel reason if cancelled */}
        {request.state === "CANCELLED" &&
          request.cancelReason && (
            <p className="text-xs text-red-500 mt-1">
              Reason: {request.cancelReason}
            </p>
          )}
      </div>

      {/* State Badge */}
      <span
        className={`px-3 py-1 rounded-full text-sm font-medium ${stateStyles[request.state]}`}
      >
        {request.state}
      </span>
    </div>
  );
}