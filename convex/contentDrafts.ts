import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => await ctx.db.query("contentDrafts").collect(),
});

export const create = mutation({
  args: { title: v.string(), platform: v.string(), text: v.string(), status: v.string() },
  handler: async (ctx, args) => await ctx.db.insert("contentDrafts", { ...args, createdAt: Date.now() }),
});
