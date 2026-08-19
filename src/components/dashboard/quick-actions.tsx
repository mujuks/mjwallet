"use client";

import { motion } from "framer-motion";
import {
  Banknote,
  ArrowRightLeft,
  HandCoins,
  QrCode,
  Clock,
  Receipt,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const actions = [
  {
    label: "Pay",
    icon: Banknote,
    href: "/wallet/send",
    color: "bg-[#1769FF]/10",
    iconColor: "text-[#1769FF]",
  },
  {
    label: "Convert",
    icon: ArrowRightLeft,
    href: "/wallet/convert",
    color: "bg-[#12B8A6]/10",
    iconColor: "text-[#12B8A6]",
  },
  {
    label: "Request",
    icon: HandCoins,
    href: "/wallet/receive",
    color: "bg-[#0B1736]/10",
    iconColor: "text-[#0B1736]",
  },
  {
    label: "QR",
    icon: QrCode,
    href: "/wallet/qr",
    color: "bg-[#1769FF]/10",
    iconColor: "text-[#1769FF]",
  },
  {
    label: "History",
    icon: Clock,
    href: "/transactions",
    color: "bg-[#0B1736]/10",
    iconColor: "text-[#0B1736]",
  },
  {
    label: "Bills",
    icon: Receipt,
    href: "/bills",
    color: "bg-[#1769FF]/10",
    iconColor: "text-[#1769FF]",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function QuickActions() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-3 sm:grid-cols-6 gap-3"
    >
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <motion.div key={action.label} variants={itemVariants}>
            <Link
              href={action.href}
              className={cn(
                "group flex flex-col items-center gap-2 rounded-2xl p-3 sm:p-4 transition-all duration-200 hover:scale-105 active:scale-95"
              )}
            >
              <div
                className={cn(
                  "flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full transition-all duration-200 group-hover:shadow-md",
                  action.color
                )}
              >
                <Icon className={cn("h-5 w-5 sm:h-6 sm:w-6", action.iconColor)} />
              </div>
              <span className="text-xs font-medium text-[#111827]">
                {action.label}
              </span>
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
