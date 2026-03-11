import { GenericQueryCtx } from "convex/server";
import { DataModel } from "../_generated/dataModel";
import { Problem } from "@/core/types";
import { generateProblems } from "@/utils/generateProblems";
import { Operator } from "@/core/operator";
import { BATTLE_QUICKFIRE_ROUNDS } from "@/core/config";

export const getActiveBattleByUid = async (ctx: GenericQueryCtx<DataModel>, uid: string) => {
  return await ctx.db
    .query('battles')
    .filter((q) =>
      q.or(
        q.and(
          q.eq(q.field('player1.id'), uid), 
          q.eq(q.field('player1.isActive'), true)
        ),
        q.and(
          q.eq(q.field('player2.id'), uid), 
          q.eq(q.field('player2.isActive'), true)
        ),
      )
    )
    .first();
};

export const generateQuestions = (mode: string) => {
  const problems: Problem[] = generateProblems(Operator.ADD, 1, 100, BATTLE_QUICKFIRE_ROUNDS);
  const questions = problems.map(p => ({ 
    expression: p.expression, 
    answer: p.answer ?? '0',
  }));
  return questions;
};
