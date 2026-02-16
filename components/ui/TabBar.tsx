"use client";

import { usePathname, useRouter } from "next/navigation";
import { Home, UtensilsCrossed, Dumbbell, TrendingUp, User } from "lucide-react";

const tabs = [
  { path: "/dashboard", label: "Dashboard", icon: Home },
  { path: "/nutrition", label: "Nutrition", icon: UtensilsCrossed },
  { path: "/workout", label: "Workout", icon: Dumbbell },
  { path: "/progress", label: "Progress", icon: TrendingUp },
  { path: "/profile", label: "Profile", icon: User },
];

export default function TabBar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/60 border-t border-white/10">
      <div className="max-w-lg mx-auto flex justify-around py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
        {tabs.map((tab) => {
          const active = pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => router.push(tab.path)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 transition-colors ${
                active ? "text-primary" : "text-white/40 hover:text-white/65"
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
