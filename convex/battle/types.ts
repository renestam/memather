import { BattleMode } from "@/core/types";

export interface ActiveBattleReturnData {
  mode: BattleMode;
  status: 'active' | 'finished';
  myUsername: string;
  opponentUsername: string;
  myScore: number;
  opponentScore: number;
  currentQuestionIndex: number;
  questionCount: number;
  currentExpression: string;
};
