"use client";

import { motion } from "framer-motion";

export function PageShell({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="mx-auto w-full max-w-[1500px] px-3 pb-6 pt-4"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-sm font-semibold tracking-wide text-zinc-100">{title}</h1>
          <p className="text-[11px] text-zinc-400">{subtitle}</p>
        </div>
      </div>
      {children}
    </motion.section>
  );
}
