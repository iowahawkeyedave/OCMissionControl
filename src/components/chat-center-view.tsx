"use client";

import { useMemo, useState } from "react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { usePolledData } from "@/hooks/use-polled-data";
import { VoiceInput } from "@/components/voice-input";

type Msg = { id: string; role: "user" | "assistant"; content: string; channel: string; ts: string; session: string };

export function ChatCenterView({ commandMode = false }: { commandMode?: boolean }) {
  const [session, setSession] = useState("default");
  const [text, setText] = useState("");
  const { data } = usePolledData<{ sessions: string[]; messages: Msg[] }>(`/api/chat-history?session=${session}`, 15000, {
    sessions: [],
    messages: [],
  });

  const grouped = useMemo(() => {
    return data.messages.reduce<Record<string, Msg[]>>((acc, msg) => {
      const key = format(new Date(msg.ts), "yyyy-MM-dd");
      acc[key] ??= [];
      acc[key].push(msg);
      return acc;
    }, {});
  }, [data.messages]);

  const send = async () => {
    if (!text.trim()) return;
    await fetch("/api/chat-send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session, text, channel: commandMode ? "command" : "webchat" }),
    });
    setText("");
  };

  if (commandMode) {
    return (
      <Card>
        <CardTitle className="mb-2">Quick Command</CardTitle>
        <Textarea placeholder="Run common operation, e.g. restart content worker" value={text} onChange={(e) => setText(e.target.value)} />
        <div className="mt-2 flex justify-end"><Button onClick={() => void send()}>Run Command</Button></div>
      </Card>
    );
  }

  return (
    <div className="grid gap-3 lg:grid-cols-[260px_1fr]">
      <Card>
        <CardTitle className="mb-2">Sessions</CardTitle>
        <div className="space-y-1">
          {data.sessions.map((s) => (
            <button key={s} onClick={() => setSession(s)} className={`block w-full rounded-xl px-2 py-1.5 text-left text-[11px] ${session === s ? "bg-cyan-500/10 text-zinc-100" : "text-zinc-400"}`}>
              {s}
            </button>
          ))}
        </div>
      </Card>
      <Card>
        <CardTitle className="mb-2">Chat Stream</CardTitle>
        <div className="h-[55vh] overflow-auto rounded-xl bg-black/25 p-2">
          {Object.entries(grouped).map(([date, msgs]) => (
            <div key={date} className="mb-3">
              <div className="mb-2 text-center text-[10px] text-zinc-500">{date}</div>
              {msgs.map((m) => (
                <div key={m.id} className={`mb-1 flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-[11px] ${m.role === "user" ? "bg-cyan-500/15 text-cyan-100" : "bg-white/[0.04] text-zinc-100"}`}>
                    <p>{m.content}</p>
                    <div className="mt-1 flex justify-end"><Badge>{m.channel}</Badge></div>
                  </div>
                </div>
              ))}
            </div>
          ))}
          {data.messages.length === 0 && <CardDescription>No messages yet.</CardDescription>}
        </div>
        <div className="mt-2 flex gap-2">
          <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Message your autonomous agent" />
          <VoiceInput onTranscript={(spoken) => setText(spoken)} />
          <Button onClick={() => void send()}>Send</Button>
        </div>
      </Card>
    </div>
  );
}
