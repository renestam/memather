export interface ActiveBattleReturnData {
  id: any;
  mode: 'survival' | 'quickfire';
  status: 'active' | 'finished';
  startTime: number;
  myUsername: string;
  opponentUsername: string;
  myScore: number;
  opponentScore: number;
  currentQuestionIndex: number;
  questionCount: number;
  currentExpression: string;
  isVictory: boolean;
  isPlayer1: boolean;
};
