import { GenericQueryCtx } from "convex/server";
import { DataModel } from "../_generated/dataModel";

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
