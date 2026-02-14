import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const listWeek = query({
  args: { from: v.number(), to: v.number() },
  handler: async (ctx, args) => {
    const events = await ctx.db.query("calendarEvents").withIndex("by_start", (q) => q.gte("startAt", args.from).lte("startAt", args.to)).collect();
    return events;
  },
});

export const create = mutation({
  args: { title: v.string(), type: v.string(), startAt: v.number(), endAt: v.number(), color: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db.insert("calendarEvents", args);
  },
});
