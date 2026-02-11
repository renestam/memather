'use client';

import { api } from "@/convex/_generated/api";
import { useQuery, useMutation } from "convex/react";
import { useState } from "react";
import BattlePage from "./BattlePage";
import BattleHomePage from "./BattleHomePage";
import BattleQueuePage from "./BattleQueuePage";

const BattleManagerPage = () => {
  const activeBattle = useQuery(api.battles.getActiveBattle);
  const queueEntry = useQuery(api.queue.getQueueEntry);
  
  const joinQueue = useMutation(api.queue.joinQueue);
  const leaveQueue = useMutation(api.queue.leaveQueue);

  const [isRequesting, setIsRequesting] = useState(false);

  const onJoinQueue = async (mode: string) => {
    setIsRequesting(true);
    try {
      await joinQueue({ mode });
    } catch (err) {
      console.error("Failed to join:", err);
      setIsRequesting(false);
    }
  };

  const onCancelQueue = async () => {
    try {
      await leaveQueue();
    } catch (err) {
      console.error("Failed to leave queue:", err);
    }
  };

  if (activeBattle) {
    return <BattlePage activeBattle={activeBattle} />;
  }
  
  if (isRequesting || queueEntry) {
    return <BattleQueuePage onCancelQueue={onCancelQueue} />
  }

  return <BattleHomePage onJoinQueue={onJoinQueue} />;
}

export default BattleManagerPage;
