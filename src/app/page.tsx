"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Globe,
  Zap,
  Brain,
  ChevronRight,
  Wallet,
  TrendingUp,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui";

const features = [
  {
    icon: Globe,
    title: "Multi-Currency",
    description:
      "Hold, send, and convert between KES and USD with real-time exchange rates.",
    color: "text-[#1769FF]",
    bg: "bg-[#1769FF]/10",
  },
  {
    icon: Shield,
    title: "Bank-Grade Security",
    description:
      "256-bit encryption, biometric auth, and real-time fraud monitoring protect every transaction.",
    color: "text-[#12B8A6]",
    bg: "bg-[#12B8A6]/10",
  },
  {
    icon: Zap,
    title: "Instant Transfers",
    description:
      "Send money to anyone in Kenya or globally. Most transfers complete in under 30 seconds.",
    color: "text-[#F59E0B]",
    bg: "bg-[#F59E0B]/10",
  },
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description:
      "Smart spending analytics, predictive budgeting, and a built-in AI assistant to manage your finances.",
    color: "text-[#8B5CF6]",
    bg: "bg-[#8B5CF6]/10",
  },
];

const stats = [
  { value: "125K+", label: "Active Users" },
  { value: "KSh 2.5B", label: "Transactions Processed" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9/5", label: "App Rating" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B1736] text-white overflow-hidden">
      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-5 md:px-12 lg:px-20">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1769FF]">
            <Wallet className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">MJ Wallet</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" className="text-white/70 hover:text-white hover:bg-white/10">
              Sign In
            </Button>
          </Link>
          <Link href="/register">
            <Button variant="primary" className="bg-[#1769FF] hover:bg-[#1558DB]">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-16 pb-24 md:px-12 lg:px-20 lg:pt-24 lg:pb-32">
        {/* Background glow effects */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-[#1769FF]/15 blur-[120px]" />
          <div className="absolute top-1/2 -right-40 h-[400px] w-[400px] rounded-full bg-[#12B8A6]/10 blur-[100px]" />
          <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[#8B5CF6]/8 blur-[80px]" />
        </div>

        {/* Grid pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <rect width="60" height="60" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
          </svg>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/60 backdrop-blur-sm mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-[#12B8A6] animate-pulse" />
              Now supporting USD wallets
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]"
          >
            Move Money.
            <br />
            <span className="bg-gradient-to-r from-[#1769FF] via-[#3D85FF] to-[#12B8A6] bg-clip-text text-transparent">
              Manage Life.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            className="mt-6 text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed"
          >
            The smartest way to send, receive, and manage your money across
            currencies. Built for Kenya, designed for the world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/register">
              <Button
                size="xl"
                className="bg-[#1769FF] hover:bg-[#1558DB] text-white px-8 text-base rounded-xl shadow-lg shadow-[#1769FF]/25 hover:shadow-xl hover:shadow-[#1769FF]/30"
              >
                Create Free Account
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                size="xl"
                className="border-white/15 text-white/70 hover:text-white hover:bg-white/5 hover:border-white/25 px-8 text-base rounded-xl"
              >
                Sign In
                <ChevronRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-white/40">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative bg-[#0A1428] px-6 py-24 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything you need to{" "}
              <span className="text-[#12B8A6]">manage your money</span>
            </h2>
            <p className="mt-4 text-white/40 text-lg max-w-xl mx-auto">
              Powerful features designed for the modern financial lifestyle.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.03] p-8 backdrop-blur-sm hover:border-white/[0.12] transition-colors"
                >
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg} mb-5`}>
                    <Icon className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-white/40 leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-6 py-24 md:px-12 lg:px-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1769FF] to-[#0B1736] p-12 md:p-16"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-40 w-40 rounded-full bg-[#12B8A6]/20 blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to take control of your finances?
              </h2>
              <p className="text-white/60 text-lg mb-8 max-w-lg mx-auto">
                Join 125,000+ users who trust MJ Wallet for their daily financial needs.
              </p>
              <Link href="/register">
                <Button
                  size="xl"
                  className="bg-white text-[#0B1736] hover:bg-white/90 px-8 text-base font-semibold rounded-xl"
                >
                  Get Started — It&apos;s Free
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] px-6 py-8 md:px-12 lg:px-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Wallet className="h-5 w-5 text-[#1769FF]" />
            <span className="font-semibold">MJ Wallet</span>
          </div>
          <p className="text-sm text-white/30">
            © 2026 MJ Wallet. All rights reserved. Move Money. Manage Life.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
