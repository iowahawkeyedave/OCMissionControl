"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "HOME" },
  { href: "/ops", label: "OPS" },
  { href: "/agents", label: "AGENTS" },
  { href: "/chat", label: "CHAT" },
  { href: "/content", label: "CONTENT" },
  { href: "/comms", label: "COMMS" },
  { href: "/knowledge", label: "KNOWLEDGE" },
  { href: "/code", label: "CODE" },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/70 px-3 py-2 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1500px] items-center gap-3">
        <div className="hidden md:inline text-[11px] font-semibold text-zinc-300">OPENCLAW MISSION CTRL</div>
        <nav className="flex flex-1 items-center gap-1">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex-1 rounded-xl px-1.5 py-2 text-center font-medium tracking-wide text-zinc-400 transition",
                  "text-[clamp(0.45rem,0.75vw,0.6875rem)]",
                  active && "bg-primary/10 text-primary",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
