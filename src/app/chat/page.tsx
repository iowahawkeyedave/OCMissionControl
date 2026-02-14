import { ChatCenterView } from "@/components/chat-center-view";
import { PageShell } from "@/components/page-shell";
import { TabBar } from "@/components/tab-bar";

export default async function ChatPage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const tab = (await searchParams).tab ?? "chat";
  return (
    <PageShell title="CHAT" subtitle="Session streams and operational command lane">
      <div className="mb-3"><TabBar tabs={[{ id: "chat", label: "Chat" }, { id: "command", label: "Command" }]} /></div>
      {tab === "chat" ? <ChatCenterView /> : <ChatCenterView commandMode />}
    </PageShell>
  );
}
