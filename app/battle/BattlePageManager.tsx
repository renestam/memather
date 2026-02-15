'use client';

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/convex/_generated/api";
import { battleModes } from "@/core/types";
import { useQuery, useMutation } from "convex/react";

import BattleHomePage from "./BattleHomePage";
import BattlePage from "./BattlePage";
import BattleQueuePage from "./BattleQueuePage";

const BattlePageManager = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const activeBattle = useQuery(api.battles.getActiveBattle);
  const queueEntry = useQuery(api.queue.getQueueEntry);
  
  const joinQueue = useMutation(api.queue.joinQueue);
  const leaveQueue = useMutation(api.queue.leaveQueue);

  const currentMode = activeBattle?.mode || queueEntry?.mode || '';

  const [isRequesting, setIsRequesting] = useState(false);

  const onJoinQueue = async (mode: string) => {
    setIsRequesting(true);
    try {
      await joinQueue({ mode });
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

  // page returns
  if (activeBattle) {
    return <BattlePage activeBattle={activeBattle} />;
  }
  
  if (isRequesting || queueEntry) {
    return <BattleQueuePage mode={currentMode} onCancelQueue={() => leaveQueue()} />
  }

  return <BattleHomePage onJoinQueue={onJoinQueue} />;
}

export default BattlePageManager;
