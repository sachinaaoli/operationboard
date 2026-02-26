import { useRequests } from "../context/RequestContext";

export default function SummaryBar() {
  const { requests } = useRequests();

  const count = (state: string) =>
    requests.filter((r) => r.state === state).length;

  return (
    <div className="bg-white p-4 rounded-xl shadow mb-4">
      <p className="font-semibold">
        {count("PENDING")} Pending ·{" "}
        {count("ACTIVE")} Active ·{" "}
        {count("COMPLETED")} Completed ·{" "}
        {count("CANCELLED")} Cancelled
      </p>
    </div>
  );
}