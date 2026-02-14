import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { TopNav } from "@/components/nav";

export const metadata: Metadata = {
  title: "OpenClaw Mission Control",
  description: "Autonomous agent command center",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#05070b] text-zinc-100 antialiased">
        <Providers>
          <div className="min-h-screen bg-[radial-gradient(circle_at_0%_0%,#0f1723_0%,#05070b_45%)]">
            <TopNav />
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
