import { createContext, useContext, useState } from "react";
import { useRequestLifecycle } from "../hooks/useRequestLifecycle";
import type { Request } from "../types/request";

type Role = "SUPERVISOR" | "OPERATOR";

interface ContextType {
  requests: Request[];
  role: Role;
  setRole: (r: Role) => void;
  cancelRequest: (id: string, reason: string) => void;
  reassignRequest: (id: string, agent: string) => void;
  startRequest: (id: string) => void;
  completeRequest: (id: string) => void;
}

const RequestContext = createContext<ContextType | null>(null);

const agents = ["Agent A", "Agent B", "Agent C"];

const generateInitialRequests = (): Request[] =>
  Array.from({ length: 10 }).map((_, i) => ({
    id: `REQ-${i + 1}`,
    state: ["PENDING", "ACTIVE", "COMPLETED"][
      Math.floor(Math.random() * 3)
    ] as any,
    assignedAgent:
      agents[Math.floor(Math.random() * agents.length)],
    lastUpdated: Date.now(),
  }));

export function RequestProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [requests, setRequests] = useState<Request[]>(
    generateInitialRequests()
  );
  const [role, setRole] =
    useState<Role>("SUPERVISOR");

  useRequestLifecycle(setRequests);

  const cancelRequest = (id: string, reason: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              state: "CANCELLED",
              cancelReason: reason,
              lastUpdated: Date.now(),
            }
          : r
      )
    );
  };

  const reassignRequest = (id: string, agent: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, assignedAgent: agent } : r
      )
    );
  };

  const startRequest = (id: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, state: "ACTIVE", lastUpdated: Date.now() }
          : r
      )
    );
  };

  const completeRequest = (id: string) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, state: "COMPLETED", lastUpdated: Date.now() }
          : r
      )
    );
  };

  return (
    <RequestContext.Provider
      value={{
        requests,
        role,
        setRole,
        cancelRequest,
        reassignRequest,
        startRequest,
        completeRequest,
      }}
    >
      {children}
    </RequestContext.Provider>
  );
}

export function useRequests() {
  const context = useContext(RequestContext);
  if (!context)
    throw new Error(
      "useRequests must be used inside RequestProvider"
    );
  return context;
}