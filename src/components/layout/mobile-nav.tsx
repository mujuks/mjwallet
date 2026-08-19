"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  Wallet,
  Plus,
  Activity,
  User,
} from "lucide-react";

interface Tab {
  label: string;
  href: string;
  icon: React.ElementType;
  isCenter?: boolean;
}

const tabs: Tab[] = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Wallet", href: "/wallet", icon: Wallet },
  { label: "Pay", href: "/send", icon: Plus, isCenter: true },
  { label: "Activity", href: "/transactions", icon: Activity },
  { label: "Profile", href: "/profile", icon: User },
];

export function MobileNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      {/* Gradient fade at top */}
      <div className="absolute inset-x-0 -top-8 h-8 bg-gradient-to-t from-white to-transparent" />

      <div className="relative flex items-end justify-around border-t border-gray-100 bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.href);

          if (tab.isCenter) {
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className="relative -mt-6 flex flex-col items-center gap-1"
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#1769FF] to-[#12B8A6] shadow-lg shadow-[#1769FF]/30"
                >
                  <Icon className="h-6 w-6 text-white" />
                </motion.div>
                <span className="text-[10px] font-semibold text-[#1769FF]">
                  {tab.label}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className="relative flex flex-col items-center gap-1 py-3"
            >
              <div className="relative">
                {active && (
                  <motion.span
                    layoutId="mobile-nav-active"
                    className="absolute -inset-2 rounded-xl bg-[#1769FF]/10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <Icon
                  className={`relative z-10 h-5 w-5 transition-colors duration-200 ${
                    active ? "text-[#1769FF]" : "text-gray-400"
                  }`}
                />
              </div>
              <span
                className={`text-[10px] font-medium transition-colors duration-200 ${
                  active ? "text-[#1769FF]" : "text-gray-400"
                }`}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
