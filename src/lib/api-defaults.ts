export const defaultSystemServices = [
  { name: "openclaw-core", status: "UP", port: 4110, lastCheck: new Date().toISOString() },
  { name: "telegram-bridge", status: "UP", port: 4111, lastCheck: new Date().toISOString() },
  { name: "discord-bridge", status: "DOWN", port: 4112, lastCheck: new Date().toISOString() },
];

export const defaultBranch = { branch: "main", dirty: false, ahead: 0, behind: 0 };

export const defaultAgents = [
  { id: "chief", name: "Chief Agent", role: "Orchestrator", model: "gpt-5", level: "L4", status: "healthy" },
  { id: "scribe", name: "Scribe", role: "Content Ops", model: "claude-sonnet-4", level: "L2", status: "healthy" },
  { id: "ops", name: "Ops", role: "Infra Monitor", model: "o3-mini", level: "L3", status: "degraded" },
];

export const defaultCrons = [
  { name: "daily-briefing", schedule: "0 7 * * *", status: "ok", consecutiveErrors: 0 },
  { name: "content-sync", schedule: "*/30 * * * *", status: "ok", consecutiveErrors: 1 },
  { name: "portfolio-check", schedule: "*/10 * * * *", status: "error", consecutiveErrors: 3 },
];

export const defaultSuggestedTasks = [
  { id: "st-1", category: "Revenue", title: "Follow up top 3 warm leads", reasoning: "Pipeline velocity is dropping.", nextAction: "Send revised offer decks", priority: "High", effort: "M", status: "pending" },
  { id: "st-2", category: "Operations", title: "Fix Telegram relay retries", reasoning: "15 failed webhook retries today.", nextAction: "Patch retry backoff and redeploy", priority: "High", effort: "S", status: "pending" },
  { id: "st-3", category: "Content", title: "Ship weekly founder note", reasoning: "Audience engagement strongest on Sunday posts.", nextAction: "Draft and queue thread", priority: "Medium", effort: "S", status: "approved" },
];

export const defaultProducts = [
  { slug: "atlas", name: "Atlas", status: "Active", health: "93%", metrics: ["MRR $22k", "DAU 1.2k"] },
  { slug: "vector", name: "Vector", status: "Development", health: "81%", metrics: ["Sprint 4", "Beta 2"] },
  { slug: "halo", name: "Halo", status: "Concept", health: "65%", metrics: ["R&D", "Spec Draft"] },
];
