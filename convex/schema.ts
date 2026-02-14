import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  activities: defineTable({
    type: v.string(),
    message: v.string(),
    createdAt: v.number(),
  }).index("by_created", ["createdAt"]),
  calendarEvents: defineTable({
    title: v.string(),
    type: v.string(),
    startAt: v.number(),
    endAt: v.number(),
    color: v.string(),
  }).index("by_start", ["startAt"]),
  tasks: defineTable({
    title: v.string(),
    status: v.string(),
    category: v.string(),
    priority: v.string(),
    effort: v.string(),
    reasoning: v.optional(v.string()),
    nextAction: v.optional(v.string()),
  }).index("by_status", ["status"]),
  contacts: defineTable({
    name: v.string(),
    company: v.string(),
    stage: v.string(),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    lastInteraction: v.optional(v.string()),
  }).index("by_stage", ["stage"]),
  contentDrafts: defineTable({
    title: v.string(),
    platform: v.string(),
    text: v.string(),
    status: v.string(),
    createdAt: v.number(),
  }).index("by_status", ["status"]),
  ecosystemProducts: defineTable({
    slug: v.string(),
    name: v.string(),
    status: v.string(),
    health: v.string(),
    metrics: v.array(v.string()),
  }).index("by_slug", ["slug"]),
});
