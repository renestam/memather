'use client';

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/convex/_generated/api";
import { BattleMode, battleModes } from "@/core/types";
import { useQuery, useMutation, useAction } from "convex/react";

import BattleHomePage from "./HomePage";
import BattlePage from "./BattlePage";
import BattleQueuePage from "./QueuePage";
import LoadingPage from "../loading";

const BattlePageManager = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const activeBattle = useQuery(api.battle.queries.getActiveBattle);
  const queueEntry = useQuery(api.queue.queries.getQueueEntry);
  
  let activePlayerCounts = useQuery(api.battle.queries.getActivePlayerCounts);
  activePlayerCounts = { 
    survival: activePlayerCounts?.survival ?? 0, 
    quickfire: activePlayerCounts?.quickfire ?? 0 
  };
  
  const joinQueue = useAction(api.queue.actions.joinQueue);
  const leaveQueue = useMutation(api.queue.mutations.leaveQueue);

  const isLoading = activeBattle === undefined || queueEntry === undefined;
  const [currentMode, setCurrentMode] = useState(activeBattle?.mode || queueEntry?.mode || '');

  const [isRequesting, setIsRequesting] = useState(false);

  const onJoinQueue = async (mode: string) => {
    setCurrentMode(mode);
    setIsRequesting(true);
    try {
      await joinQueue({ mode: mode as BattleMode });
    } catch (err) {
      console.error("Failed to join:", err);
    } finally {
      setIsRequesting(false);
    }
  };

  // no ongoing battle - start one from params if available
  useEffect(() => {
    const mode = searchParams.get('mode') ?? '';
    if (battleModes.includes(mode) && !activeBattle && !queueEntry && !isRequesting) {
      onJoinQueue(mode);
      router.replace('/battle'); // remove params from route
    }
  }, [searchParams, activeBattle, queueEntry, router]);

  // PAGE RETURNS
  if (isLoading) {
    return <LoadingPage />
  }

  if (activeBattle) {
    return <BattlePage activeBattle={activeBattle} onJoinQueue={onJoinQueue} />;
  }
  
  if (isRequesting || queueEntry) {
    return <BattleQueuePage 
      mode={(queueEntry?.mode || currentMode) as BattleMode} 
      onCancelQueue={() => leaveQueue()} 
      activePlayerCounts={activePlayerCounts}
    />
  }

  return <BattleHomePage 
    onJoinQueue={onJoinQueue} 
    activePlayerCounts={activePlayerCounts}
  />;
}

export default BattlePageManager;
