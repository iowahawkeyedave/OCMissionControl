import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  args: {},
  handler: async (ctx) => await ctx.db.query("contacts").collect(),
});

export const create = mutation({
  args: {
    name: v.string(),
    company: v.string(),
    stage: v.string(),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    lastInteraction: v.optional(v.string()),
  },
  handler: async (ctx, args) => await ctx.db.insert("contacts", args),
});
