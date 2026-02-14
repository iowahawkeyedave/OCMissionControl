"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { usePolledData } from "@/hooks/use-polled-data";

const categories = ["All", "Revenue", "Product", "Community", "Content", "Operations", "Clients", "Trading", "Brand"];

type SuggestedTask = { id: string; category: string; title: string; reasoning: string; nextAction: string; priority: string; effort: string; status: "pending" | "approved" | "rejected" };

export function SuggestedTasksView() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const { data, loading } = usePolledData<{ tasks: SuggestedTask[] }>("/api/suggested-tasks", 15000, { tasks: [] });

  const tasks = useMemo(() => {
    return data.tasks.filter((task) => {
      const okStatus = statusFilter === "all" || task.status === statusFilter;
      const okCategory = categoryFilter === "All" || task.category === categoryFilter;
      return okStatus && okCategory;
    });
  }, [categoryFilter, data.tasks, statusFilter]);

  const act = async (id: string, action: "approved" | "rejected") => {
    await fetch("/api/suggested-tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action }),
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Input value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} placeholder="status: all/pending/approved/rejected" className="w-56" />
        <div className="flex flex-wrap gap-1">
          {categories.map((category) => (
            <Button key={category} className={categoryFilter === category ? "border-cyan-300/40" : ""} onClick={() => setCategoryFilter(category)}>
              {category}
            </Button>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {!loading && tasks.length === 0 && <Card><CardDescription>No suggested tasks match these filters.</CardDescription></Card>}
        {tasks.map((task) => (
          <Card key={task.id}>
            <div className="mb-2 flex items-center justify-between">
              <CardTitle>{task.title}</CardTitle>
              <Badge>{task.status}</Badge>
            </div>
            <CardDescription className="mb-1">{task.reasoning}</CardDescription>
            <CardDescription className="mb-2">Next: {task.nextAction}</CardDescription>
            <div className="mb-2 flex gap-1">
              <Badge>{task.category}</Badge><Badge>{task.priority}</Badge><Badge>{task.effort}</Badge>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => void act(task.id, "approved")}>Approve</Button>
              <Button onClick={() => void act(task.id, "rejected")}>Reject</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
