import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("activities").order("desc").take(100);
  },
});

export const create = mutation({
  args: { type: v.string(), message: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db.insert("activities", { ...args, createdAt: Date.now() });
  },
});
