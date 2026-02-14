import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: { status: v.optional(v.string()) },
  handler: async (ctx, args) => {
    if (!args.status) return await ctx.db.query("tasks").collect();
    return await ctx.db.query("tasks").withIndex("by_status", (q) => q.eq("status", args.status!)).collect();
  },
});

export const upsert = mutation({
  args: {
    id: v.optional(v.id("tasks")),
    title: v.string(),
    status: v.string(),
    category: v.string(),
    priority: v.string(),
    effort: v.string(),
    reasoning: v.optional(v.string()),
    nextAction: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    if (args.id) {
      const { id, ...patch } = args;
      await ctx.db.patch(id, patch);
      return id;
    }
    return await ctx.db.insert("tasks", args);
  },
});
