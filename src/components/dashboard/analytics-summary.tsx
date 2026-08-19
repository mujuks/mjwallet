"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  PiggyBank,
  ArrowRightLeft,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Income",
    amount: "KSh 85,000",
    change: "+12.5%",
    up: true,
    icon: TrendingUp,
    color: "text-[#16A34A]",
    bg: "bg-[#16A34A]/10",
  },
  {
    label: "Expenses",
    amount: "KSh 42,500",
    change: "-8.3%",
    up: false,
    icon: TrendingDown,
    color: "text-[#DC2626]",
    bg: "bg-[#DC2626]/10",
  },
  {
    label: "Savings",
    amount: "KSh 42,500",
    change: "+5.2%",
    up: true,
    icon: PiggyBank,
    color: "text-[#1769FF]",
    bg: "bg-[#1769FF]/10",
  },
  {
    label: "Conversions",
    amount: "3",
    change: "+1",
    up: true,
    icon: ArrowRightLeft,
    color: "text-[#12B8A6]",
    bg: "bg-[#12B8A6]/10",
  },
];

const weeklyData = [
  { day: "Mon", amount: 8500 },
  { day: "Tue", amount: 6200 },
  { day: "Wed", amount: 12000 },
  { day: "Thu", amount: 4500 },
  { day: "Fri", amount: 7800 },
  { day: "Sat", amount: 3500 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg bg-[#0B1736] px-3 py-2 text-xs text-white shadow-lg">
        <p className="font-medium">{label}</p>
        <p className="text-[#12B8A6]">
          KSh {payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function AnalyticsSummary() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="rounded-2xl bg-white p-5 sm:p-6 shadow-sm border border-gray-100"
    >
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-[#111827]">This Month</h3>
        <p className="text-xs text-[#64748B]">August 2026 overview</p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mb-5 grid grid-cols-2 gap-3"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="rounded-xl bg-[#F7F9FC] p-3.5"
            >
              <div className="mb-2 flex items-center gap-2">
                <div
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-lg",
                    stat.bg
                  )}
                >
                  <Icon className={cn("h-3.5 w-3.5", stat.color)} />
                </div>
                <span className="text-xs font-medium text-[#64748B]">
                  {stat.label}
                </span>
              </div>
              <p className="text-lg font-bold text-[#111827]">{stat.amount}</p>
              <span
                className={cn(
                  "text-[10px] font-medium",
                  stat.up ? "text-[#16A34A]" : "text-[#DC2626]"
                )}
              >
                {stat.change}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      <div>
        <p className="mb-3 text-xs font-medium text-[#64748B]">
          Weekly Spending
        </p>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData} barCategoryGap="30%">
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "#64748B" }}
              />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} cursor={false} />
              <Bar
                dataKey="amount"
                fill="#1769FF"
                radius={[6, 6, 0, 0]}
                maxBarSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
