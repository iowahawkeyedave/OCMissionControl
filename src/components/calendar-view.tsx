"use client";

import { useMemo, useState } from "react";
import { addDays, format, startOfWeek } from "date-fns";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type CalendarItem = { id: string; title: string; dayOffset: number; time: string; type: string };

export function CalendarView() {
  const [items, setItems] = useState<CalendarItem[]>([]);
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("09:00");
  const [dayOffset, setDayOffset] = useState(0);
  const weekStart = useMemo(() => startOfWeek(new Date(), { weekStartsOn: 1 }), []);

  const create = () => {
    if (!title) return;
    setItems((prev) => [...prev, { id: crypto.randomUUID(), title, dayOffset, time, type: "Focus" }]);
    setTitle("");
  };

  return (
    <div className="space-y-3">
      <Card>
        <CardTitle className="mb-2">Create Event</CardTitle>
        <div className="grid gap-2 sm:grid-cols-4">
          <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Input placeholder="Time" value={time} onChange={(e) => setTime(e.target.value)} />
          <Input placeholder="Day offset (0-6)" value={String(dayOffset)} onChange={(e) => setDayOffset(Number(e.target.value || 0))} />
          <Button onClick={create}>Create</Button>
        </div>
      </Card>
      <div className="grid gap-2 md:grid-cols-7">
        {Array.from({ length: 7 }).map((_, idx) => {
          const day = addDays(weekStart, idx);
          const dayItems = items.filter((item) => item.dayOffset === idx);
          return (
            <Card key={idx}>
              <CardTitle>{format(day, "EEE dd")}</CardTitle>
              <div className="mt-2 space-y-1">
                {dayItems.length === 0 && <CardDescription>No events</CardDescription>}
                {dayItems.map((item) => (
                  <div key={item.id} className="rounded-xl border border-cyan-300/20 bg-cyan-400/10 px-2 py-1 text-[11px] text-zinc-100">
                    {item.time} {item.title}
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
