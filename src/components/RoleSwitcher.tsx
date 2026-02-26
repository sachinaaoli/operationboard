import { useRequests } from "../context/RequestContext";

export default function RoleSwitcher() {
  const { role, setRole } = useRequests();

  return (
    <div className="mb-6">
      <button
        className={`mr-2 px-4 py-2 rounded ${
          role === "SUPERVISOR"
            ? "bg-blue-500 text-white"
            : "bg-gray-200"
        }`}
        onClick={() => setRole("SUPERVISOR")}
      >
        Supervisor
      </button>

      <button
        className={`px-4 py-2 rounded ${
          role === "OPERATOR"
            ? "bg-blue-500 text-white"
            : "bg-gray-200"
        }`}
        onClick={() => setRole("OPERATOR")}
      >
        Operator
      </button>
    </div>
  );
}