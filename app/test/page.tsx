"use client";

import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function Test() {
  const activeMatch = useQuery(api.queries.getActiveMatch.getActiveMatch, {
    userId: "player1",
  });
  
  const joinQueue = async () => {
    await fetch('/api/battle/join-queue', { method: 'POST' });
  }

  return (
    <div>
      <button className="btn btn-primary" onClick={joinQueue}>
        Join Queue
      </button>

      <pre>{JSON.stringify(activeMatch, null, 2)}</pre>
    </div>
  );
}
