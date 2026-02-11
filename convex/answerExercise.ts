// import { mutation } from '../_generated/server';

// export const answerQuestion = mutation(({ db }, { matchId, userId, answer }: { matchId: string, userId: string, answer: number }) => {
//   const match = db.table("matches").get(matchId);
//   if (!match || match.state !== "active") throw new Error("Invalid match");

//   if (match.firstResponderId) return; // someone already answered

//   const correctAnswer = eval(match.currentQuestion!); // simple for math
//   if (answer === correctAnswer) {
//     // update score
//     if (match.player1Id === userId) {
//       db.table("matches").update(matchId, {
//         player1Score: match.player1Score + 1,
//         firstResponderId: userId
//       });
//     } else {
//       db.table("matches").update(matchId, {
//         player2Score: match.player2Score + 1,
//         firstResponderId: userId
//       });
//     }
//   } else {
//     // wrong answer: optionally notify, do nothing
//   }
// });
