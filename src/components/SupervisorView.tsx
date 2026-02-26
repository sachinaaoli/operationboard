import { useRequests } from "../context/RequestContext";
import RequestCard from "./RequestCard";
import { useState } from "react";

export default function SupervisorView() {
  const { requests, cancelRequest, reassignRequest } = useRequests();

  const [cancelId, setCancelId] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const [filter, setFilter] = useState("ALL");

  // Filter logic
  const filtered =
    filter === "ALL"
      ? requests
      : requests.filter((r) => r.state === filter);

  // Count per state
  const count = (state: string) =>
    requests.filter((r) => r.state === state).length;

  // Workload summary (only ACTIVE requests)
  const activeRequests = requests.filter((r) => r.state === "ACTIVE");

  const workload: Record<string, number> = {};
  activeRequests.forEach((r) => {
    workload[r.assignedAgent] =
      (workload[r.assignedAgent] || 0) + 1;
  });

  return (
    <div className="space-y-6">

      {/* Title */}
      <h2 className="text-2xl font-bold">Supervisor Dashboard</h2>

      {/* Summary Bar */}
      <div className="bg-white p-4 rounded-xl shadow">
        <p className="font-semibold">
          {count("PENDING")} Pending ·{" "}
          {count("ACTIVE")} Active ·{" "}
          {count("COMPLETED")} Completed ·{" "}
          {count("CANCELLED")} Cancelled
        </p>
      </div>

      {/* Filter */}
      <div>
        <select
          className="border p-2 rounded"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="ALL">All</option>
          <option value="PENDING">Pending</option>
          <option value="ACTIVE">Active</option>
          <option value="COMPLETED">Completed</option>
          <option value="CANCELLED">Cancelled</option>
        </select>
      </div>

      {/* Workload Summary */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="font-semibold mb-2">Agent Workload (Active)</h3>
        {Object.keys(workload).length === 0 ? (
          <p className="text-gray-500 text-sm">No active requests</p>
        ) : (
          Object.entries(workload).map(([agent, count]) => (
            <p key={agent}>
              {agent}: {count} active
            </p>
          ))
        )}
      </div>

      {/* Request List */}
      <div className="space-y-3">
        {filtered.map((req) => (
          <div
            key={req.id}
            className="bg-white p-4 rounded-xl shadow"
          >
            <RequestCard request={req} />

            {req.state === "ACTIVE" && (
              <div className="mt-3 flex gap-2">
                {/* Cancel Button */}
                <button
                  className="bg-red-500 text-white px-3 py-1 rounded"
                  onClick={() => setCancelId(req.id)}
                >
                  Cancel
                </button>

                {/* Reassign Dropdown */}
                <select
                  className="border p-1 rounded"
                  onChange={(e) =>
                    reassignRequest(req.id, e.target.value)
                  }
                  defaultValue={req.assignedAgent}
                >
                  <option>Agent A</option>
                  <option>Agent B</option>
                  <option>Agent C</option>
                </select>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Cancel Modal */}
      {cancelId && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-xl w-80">
            <h3 className="font-semibold mb-3">
              Cancel Request
            </h3>

            <textarea
              className="w-full border p-2 mb-3 rounded"
              placeholder="Enter reason..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />

            <div className="flex justify-end gap-2">
              <button
                className="px-3 py-1"
                onClick={() => {
                  setCancelId(null);
                  setReason("");
                }}
              >
                Close
              </button>

              <button
                className="bg-red-500 text-white px-3 py-1 rounded"
                onClick={() => {
                  if (reason.trim()) {
                    cancelRequest(cancelId, reason);
                    setCancelId(null);
                    setReason("");
                  }
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}