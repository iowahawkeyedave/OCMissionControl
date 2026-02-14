"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CircleDollarSign, Cpu, FileStack, Timer, Waves } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { usePolledData } from "@/hooks/use-polled-data";
import { LiveBadge } from "@/components/live-badge";

type SystemState = { services: Array<{ name: string; status: "UP" | "DOWN"; port: number; lastCheck: string }> };
type AgentState = { activeAgents: number; healthyAgents: number; unhealthyAgents: number; activeSubAgents: number; agents: Array<{ id: string; name: string; status: string; role: string; model: string; level: string }> };
type CronState = { jobs: Array<{ name: string; schedule: string; status: string; consecutiveErrors: number }> };
type RevenueState = { revenue: number; monthlyBurn: number; net: number };
type ContentState = { counts: Record<string, number> };

const cards = [
  { key: "sys", title: "System Health", icon: Cpu },
  { key: "agent", title: "Agent Status", icon: Waves },
  { key: "cron", title: "Cron Health", icon: Timer },
  { key: "rev", title: "Revenue Tracker", icon: CircleDollarSign },
  { key: "content", title: "Content Pipeline", icon: FileStack },
  { key: "stats", title: "Quick Stats", icon: AlertTriangle },
];

export function DashboardOverview() {
  const system = usePolledData<SystemState>("/api/system-state", 15000, { services: [] });
  const agents = usePolledData<AgentState>("/api/agents", 15000, {
    activeAgents: 0,
    healthyAgents: 0,
    unhealthyAgents: 0,
    activeSubAgents: 0,
    agents: [],
  });
  const cron = usePolledData<CronState>("/api/cron-health", 15000, { jobs: [] });
  const revenue = usePolledData<RevenueState>("/api/revenue", 15000, { revenue: 0, monthlyBurn: 0, net: 0 });
  const content = usePolledData<ContentState>("/api/content-pipeline", 15000, { counts: {} });

  return (
    <div className="space-y-3">
      <div className="flex justify-end">
        <LiveBadge />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card, idx) => (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.3 }}
          >
            <Card className="h-full">
              <div className="mb-3 flex items-center justify-between">
                <CardTitle>{card.title}</CardTitle>
                <card.icon className="size-4 text-cyan-300/80" />
              </div>
              <CardDescription>
                {card.key === "sys" &&
                  (system.loading ? (
                    <Skeleton className="h-14" />
                  ) : (
                    `${system.data.services.filter((s) => s.status === "UP").length}/${system.data.services.length} services up`
                  ))}
                {card.key === "agent" &&
                  (agents.loading ? (
                    <Skeleton className="h-14" />
                  ) : (
                    `${agents.data.activeAgents} active • ${agents.data.healthyAgents}/${agents.data.activeAgents} healthy • ${agents.data.activeSubAgents} sub-agents`
                  ))}
                {card.key === "cron" &&
                  (cron.loading ? (
                    <Skeleton className="h-14" />
                  ) : (
                    `${cron.data.jobs.length} jobs • ${cron.data.jobs.filter((j) => j.status === "ok").length} healthy`
                  ))}
                {card.key === "rev" &&
                  (revenue.loading ? (
                    <Skeleton className="h-14" />
                  ) : (
                    `$${revenue.data.revenue.toLocaleString()} revenue • $${revenue.data.monthlyBurn.toLocaleString()} burn • $${revenue.data.net.toLocaleString()} net`
                  ))}
                {card.key === "content" &&
                  (content.loading ? (
                    <Skeleton className="h-14" />
                  ) : (
                    Object.entries(content.data.counts)
                      .map(([k, v]) => `${k}: ${v}`)
                      .join(" • ")
                  ))}
                {card.key === "stats" &&
                  `${cron.data.jobs.length} scheduled jobs • ${agents.data.activeAgents} active sessions • ${Math.max(0, 99 - agents.data.unhealthyAgents)}% uptime`}
              </CardDescription>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
