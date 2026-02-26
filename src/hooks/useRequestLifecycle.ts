import { useEffect } from "react";
import type { Request } from "../types/request";

export function useRequestLifecycle(
  setRequests: React.Dispatch<React.SetStateAction<Request[]>>
) {
  useEffect(() => {
    const interval = setInterval(() => {
      setRequests((prev) =>
        prev.map((req) => {
          if (req.state === "PENDING") {
            return {
              ...req,
              state: "ACTIVE",
              lastUpdated: Date.now(),
            };
          }
          if (req.state === "ACTIVE") {
            return {
              ...req,
              state: "COMPLETED",
              lastUpdated: Date.now(),
            };
          }
          return req;
        })
      );
    }, 8000);

    return () => clearInterval(interval);
  }, [setRequests]);
}