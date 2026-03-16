/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as battle_actions from "../battle/actions.js";
import type * as battle_helpers from "../battle/helpers.js";
import type * as battle_mutations from "../battle/mutations.js";
import type * as battle_queries from "../battle/queries.js";
import type * as battle_submitAnswer from "../battle/submitAnswer.js";
import type * as battle_types from "../battle/types.js";
import type * as queue_actions from "../queue/actions.js";
import type * as queue_mutations from "../queue/mutations.js";
import type * as queue_queries from "../queue/queries.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "battle/actions": typeof battle_actions;
  "battle/helpers": typeof battle_helpers;
  "battle/mutations": typeof battle_mutations;
  "battle/queries": typeof battle_queries;
  "battle/submitAnswer": typeof battle_submitAnswer;
  "battle/types": typeof battle_types;
  "queue/actions": typeof queue_actions;
  "queue/mutations": typeof queue_mutations;
  "queue/queries": typeof queue_queries;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
