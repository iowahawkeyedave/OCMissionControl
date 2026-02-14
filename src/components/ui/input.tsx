import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      className={cn(
        "h-9 w-full rounded-xl border border-white/10 bg-black/40 px-3 text-xs text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-cyan-400/60",
        className,
      )}
      {...props}
    />
  );
}
