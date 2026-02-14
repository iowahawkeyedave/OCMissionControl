"use client";

import { motion } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

export type TabItem = { id: string; label: string };

export function TabBar({ tabs }: { tabs: TabItem[] }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const activeTab = params.get("tab") ?? tabs[0]?.id;

  return (
    <div className="inline-flex rounded-2xl border border-white/10 bg-white/[0.03] p-1 backdrop-blur-xl">
      {tabs.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            className={cn("relative rounded-xl px-3 py-1.5 text-[11px]", active ? "text-zinc-100" : "text-zinc-400")}
            onClick={() => {
              const next = new URLSearchParams(params.toString());
              next.set("tab", tab.id);
              router.replace(`${pathname}?${next.toString()}`);
            }}
          >
            {active && (
              <motion.span
                layoutId="active-tab"
                className="absolute inset-0 -z-10 rounded-xl border border-cyan-300/20 bg-cyan-400/10"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
