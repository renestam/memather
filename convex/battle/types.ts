export interface ActiveBattleData {
  id: any;
  mode: 'survival' | 'quickfire';
  status: 'active' | 'finished';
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
