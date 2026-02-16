"use client";

import "./globals.css";
import { usePathname } from "next/navigation";
import TabBar from "@/components/ui/TabBar";

const appPages = ["/dashboard", "/nutrition", "/workout", "/progress", "/profile"];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showTabBar = appPages.some((p) => pathname.startsWith(p));

  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>FitApp</title>
      </head>
      <body className="animated-bg min-h-screen antialiased">
        <main className={`max-w-lg mx-auto ${showTabBar ? "pb-24" : ""}`}>
          {children}
        </main>
        {showTabBar && <TabBar />}
      </body>
    </html>
  );
}
