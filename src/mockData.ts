import type { Request } from "./types/request";

const agents = ["Agent A", "Agent B", "Agent C"];

export const generateInitialRequests = (): Request[] => {
  return Array.from({ length: 10 }).map((_, i) => ({
    id: `REQ-${i + 1}`,
    state: ["PENDING", "ACTIVE", "COMPLETED"][
      Math.floor(Math.random() * 3)
    ] as any,
    assignedAgent: agents[Math.floor(Math.random() * agents.length)],
    lastUpdated: Date.now(),
  }));
};