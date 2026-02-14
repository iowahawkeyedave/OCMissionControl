import { mutation } from "./_generated/server";

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    await ctx.db.insert("activities", { type: "system", message: "Seeded activity", createdAt: Date.now() });
    await ctx.db.insert("calendarEvents", { title: "Weekly Sync", type: "ops", startAt: Date.now(), endAt: Date.now() + 3600000, color: "cyan" });
    await ctx.db.insert("tasks", { title: "Ship dashboard", status: "pending", category: "Product", priority: "High", effort: "M" });
    await ctx.db.insert("contacts", { name: "Jane Doe", company: "Orbit Labs", stage: "Prospect", email: "jane@orbit.io" });
    await ctx.db.insert("contentDrafts", { title: "Launch Thread", platform: "X", text: "Draft", status: "Draft", createdAt: Date.now() });
    await ctx.db.insert("ecosystemProducts", { slug: "atlas", name: "Atlas", status: "Active", health: "92%", metrics: ["MRR $20k"] });
  },
});
