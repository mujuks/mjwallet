"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowRightLeft,
  History,
  BarChart3,
  PiggyBank,
  Link2,
  QrCode,
  Shield,
  Settings,
  Store,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useUIStore, useAuthStore } from "@/lib/store";
import { UserRole } from "@/types";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  roles?: UserRole[];
}

const mainNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Wallet", href: "/wallet", icon: Wallet },
  { label: "Send", href: "/send", icon: ArrowUpRight },
  { label: "Receive", href: "/receive", icon: ArrowDownLeft },
  { label: "Convert", href: "/convert", icon: ArrowRightLeft },
  { label: "Transactions", href: "/transactions", icon: History },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Savings", href: "/savings", icon: PiggyBank },
  { label: "Payment Links", href: "/payment-links", icon: Link2 },
  { label: "QR Pay", href: "/qr-pay", icon: QrCode },
];

const bottomNavItems: NavItem[] = [
  { label: "Security", href: "/security", icon: Shield },
  {
    label: "Admin",
    href: "/admin",
    icon: Settings,
    roles: [UserRole.ADMIN],
  },
  {
    label: "Merchant",
    href: "/merchant",
    icon: Store,
    roles: [UserRole.MERCHANT],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { user, logout } = useAuthStore();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const filteredBottomItems = bottomNavItems.filter((item) => {
    if (!item.roles) return true;
    if (!user) return false;
    return item.roles.includes(user.role);
  });

  const isActive = (href: string) => {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  };

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 280 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed left-0 top-0 z-40 hidden h-screen flex-col border-r border-white/5 bg-[#0B1736] md:flex"
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-white/5 px-4">
        <AnimatePresence mode="wait">
          {!sidebarCollapsed ? (
            <motion.div
              key="full-logo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1769FF] to-[#12B8A6]">
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-white">
                  MJ Wallet
                </span>
                <span className="text-[10px] leading-tight text-[#12B8A6]">
                  Move Money. Manage Life.
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="icon-logo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1769FF] to-[#12B8A6]">
                <Wallet className="h-5 w-5 text-white" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!sidebarCollapsed && (
          <button
            onClick={toggleSidebar}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Collapse toggle for collapsed state */}
      {sidebarCollapsed && (
        <button
          onClick={toggleSidebar}
          className="mx-auto mt-2 flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      )}

      {/* Main Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4 scrollbar-hide">
        {mainNavItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          const hovered = hoveredItem === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              onMouseEnter={() => setHoveredItem(item.href)}
              onMouseLeave={() => setHoveredItem(null)}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                sidebarCollapsed ? "justify-center px-2" : ""
              } ${
                active
                  ? "bg-[#1769FF] text-white shadow-lg shadow-[#1769FF]/25"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl bg-[#1769FF]"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                />
              )}

              {!active && hovered && (
                <motion.span
                  layoutId="sidebar-hover"
                  className="absolute inset-0 rounded-xl bg-white/5"
                  transition={{ type: "spring", bounce: 0.15, duration: 0.3 }}
                />
              )}

              <Icon className="relative z-10 h-5 w-5 shrink-0" />

              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    className="relative z-10 whitespace-nowrap overflow-hidden"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 hidden rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white shadow-xl group-hover:block z-50">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Nav */}
      <div className="space-y-1 border-t border-white/5 px-3 py-4">
        {filteredBottomItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                sidebarCollapsed ? "justify-center px-2" : ""
              } ${
                active
                  ? "bg-[#1769FF] text-white shadow-lg shadow-[#1769FF]/25"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className="relative z-10 h-5 w-5 shrink-0" />

              <AnimatePresence>
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{ opacity: 1, width: "auto" }}
                    exit={{ opacity: 0, width: 0 }}
                    className="relative z-10 whitespace-nowrap overflow-hidden"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>

              {sidebarCollapsed && (
                <div className="absolute left-full ml-2 hidden rounded-lg bg-gray-900 px-3 py-1.5 text-xs font-medium text-white shadow-xl group-hover:block z-50">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {/* User Section */}
      <div className="border-t border-white/5 px-3 py-4">
        <div
          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/5 ${
            sidebarCollapsed ? "justify-center px-2" : ""
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1769FF] to-[#12B8A6] text-sm font-bold text-white">
            {user ? `${user.firstName[0]}${user.lastName[0]}` : "U"}
          </div>

          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="flex flex-1 items-center justify-between overflow-hidden"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-white truncate max-w-[120px]">
                    {user ? `${user.firstName} ${user.lastName}` : "Guest User"}
                  </span>
                  <span className="text-xs text-gray-500 truncate max-w-[120px]">
                    {user?.email || "guest@mjwallet.com"}
                  </span>
                </div>

                <button
                  onClick={() => logout()}
                  className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-white/10 hover:text-red-400"
                  title="Sign out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.aside>
  );
}
