import { BattleMode, BattleStatus } from "@/core/types";

export interface ActiveBattleData {
  id: any;
  mode: BattleMode;
  status: BattleStatus;
  startTime: number;
  myUsername: string;
  opponentUsername: string;
  roundWinnerUsername: string;
  battleWinnerUsername: string;
  myScore: number;
  opponentScore: number;
  myStrikes: number;
  opponentStrikes: number;
  currentQuestionIndex: number;
  questionCount: number;
  currentExpression: string;
  isVictory: boolean;
  isDraw: boolean;
  isFinished: boolean;
  isPlayer1: boolean;
  isOutOfGuesses: boolean;
  lastSubmittedAt: number | null;
  isCooldown: boolean;
  isRoundGap: boolean;
};

export interface ActivePlayerCountsData {
  survival: number;
  quickfire: number;
};
