"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  Wallet,
  ArrowRight,
  ArrowLeft,
  User,
  Phone,
  CheckCircle,
  Shield,
  KeyRound,
} from "lucide-react";
import { Button, Input } from "@/components/ui";

type Step = 1 | 2 | 3;

export default function RegisterPage() {
  const [step, setStep] = useState<Step>(1);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+254");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [otp, setOtp] = useState("");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");

  const steps = [
    { number: 1, label: "Details", icon: User },
    { number: 2, label: "Verify Phone", icon: Phone },
    { number: 3, label: "Set PIN", icon: KeyRound },
  ];

  const handleNext = () => {
    if (step < 3) setStep((s) => (s + 1) as Step);
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => (s - 1) as Step);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      window.location.href = "/dashboard";
    }, 1500);
  };

  const slideVariants = {
    enter: (direction: number) => ({ x: direction > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction: number) => ({ x: direction > 0 ? -60 : 60, opacity: 0 }),
  };

  return (
    <div className="w-full max-w-[1000px] overflow-hidden rounded-2xl bg-[#111D3A] shadow-2xl shadow-black/40">
      <div className="flex flex-col lg:flex-row">
        {/* Left panel */}
        <div className="hidden lg:flex lg:w-[42%] relative flex-col justify-between bg-gradient-to-br from-[#0B1736] via-[#0f2045] to-[#0B1736] p-10">
          <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="reg-grid" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
                  <circle cx="15" cy="15" r="1" fill="white" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#reg-grid)" />
            </svg>
          </div>

          <div className="relative z-10">
            <Link href="/" className="flex items-center gap-2.5 mb-12">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1769FF]">
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">MJ Wallet</span>
            </Link>

            <h2 className="text-3xl font-bold text-white leading-tight">
              Start your financial
              <br />
              <span className="text-[#12B8A6]">journey today</span>
            </h2>
          </div>

          <div className="relative z-10">
            <p className="text-sm text-white/30">
              By creating an account, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>

        {/* Right form panel */}
        <div className="flex w-full flex-col justify-center px-8 py-10 sm:px-12 lg:w-[58%]">
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Link href="/" className="flex items-center gap-2.5 mb-8 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1769FF]">
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">MJ Wallet</span>
            </Link>

            <h1 className="text-2xl font-bold text-white mb-1">Create your account</h1>
            <p className="text-sm text-white/40 mb-6">Step {step} of 3 — {steps[step - 1].label}</p>

            {/* Step indicators */}
            <div className="flex gap-2 mb-8">
              {steps.map((s) => (
                <div key={s.number} className="flex items-center gap-2 flex-1">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                    step >= s.number
                      ? "bg-[#1769FF] text-white"
                      : "bg-white/10 text-white/30"
                  }`}>
                    {step > s.number ? <CheckCircle className="h-4 w-4" /> : s.number}
                  </div>
                  <span className={`text-xs hidden sm:block ${step >= s.number ? "text-white/70" : "text-white/30"}`}>
                    {s.label}
                  </span>
                  {s.number < 3 && <div className={`flex-1 h-px ${step > s.number ? "bg-[#1769FF]" : "bg-white/10"}`} />}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait" custom={1}>
                {step === 1 && (
                  <motion.div
                    key="step1"
                    custom={1}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        label="First name"
                        placeholder="Maxwell"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        leftIcon={<User className="h-4 w-4" />}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#1769FF]"
                      />
                      <Input
                        label="Last name"
                        placeholder="Ochieng"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#1769FF]"
                      />
                    </div>
                    <Input
                      label="Email address"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      leftIcon={<Mail className="h-4 w-4" />}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#1769FF]"
                    />
                    <Input
                      label="Phone number"
                      type="tel"
                      placeholder="+254 712 345 678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      leftIcon={<Phone className="h-4 w-4" />}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#1769FF]"
                    />
                    <Input
                      label="Password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a strong password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      leftIcon={<Lock className="h-4 w-4" />}
                      rightIcon={
                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="text-white/40 hover:text-white/70">
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      }
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#1769FF]"
                    />
                    <Input
                      label="Confirm Password"
                      type="password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      leftIcon={<Lock className="h-4 w-4" />}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#1769FF]"
                    />
                    <label className="flex items-start gap-2 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-white/20 bg-white/5 text-[#1769FF] focus:ring-[#1769FF]"
                      />
                      <span className="text-xs text-white/40 leading-relaxed">
                        I agree to MJ Wallet&apos;s Terms of Service and Privacy Policy
                      </span>
                    </label>
                    <Button
                      type="button"
                      fullWidth
                      size="lg"
                      onClick={handleNext}
                      disabled={!firstName || !email || !agreed}
                      className="bg-[#1769FF] hover:bg-[#1558DB] text-white rounded-xl mt-2"
                    >
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    custom={1}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="rounded-xl bg-[#1769FF]/10 p-4 flex items-center gap-3 mb-4">
                      <Shield className="h-5 w-5 text-[#1769FF] flex-shrink-0" />
                      <p className="text-sm text-white/60">
                        We sent a 6-digit verification code to <span className="text-white font-medium">{phone}</span>
                      </p>
                    </div>
                    <Input
                      label="Verification code"
                      placeholder="000000"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      leftIcon={<Mail className="h-4 w-4" />}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#1769FF] text-center text-lg tracking-[0.5em] font-mono"
                      maxLength={6}
                    />
                    <button type="button" className="text-sm text-[#1769FF] hover:text-[#3D85FF]">
                      Resend code
                    </button>
                    <div className="flex gap-3 pt-2">
                      <Button type="button" variant="ghost" onClick={handleBack} className="text-white/50 hover:text-white hover:bg-white/10 rounded-xl">
                        <ArrowLeft className="h-4 w-4" /> Back
                      </Button>
                      <Button
                        type="button"
                        fullWidth
                        onClick={handleNext}
                        disabled={otp.length !== 6}
                        className="bg-[#1769FF] hover:bg-[#1558DB] text-white rounded-xl"
                      >
                        Verify
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    custom={1}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <div className="rounded-xl bg-[#12B8A6]/10 p-4 flex items-center gap-3 mb-4">
                      <KeyRound className="h-5 w-5 text-[#12B8A6] flex-shrink-0" />
                      <p className="text-sm text-white/60">
                        Set a 6-digit PIN to authorize transactions. Keep it secret.
                      </p>
                    </div>
                    <Input
                      label="Transaction PIN"
                      type="password"
                      placeholder="••••••"
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      leftIcon={<KeyRound className="h-4 w-4" />}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#1769FF] text-center text-lg tracking-[0.5em] font-mono"
                      maxLength={6}
                    />
                    <Input
                      label="Confirm PIN"
                      type="password"
                      placeholder="••••••"
                      value={confirmPin}
                      onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      leftIcon={<KeyRound className="h-4 w-4" />}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-[#1769FF] text-center text-lg tracking-[0.5em] font-mono"
                      maxLength={6}
                    />
                    <div className="flex gap-3 pt-2">
                      <Button type="button" variant="ghost" onClick={handleBack} className="text-white/50 hover:text-white hover:bg-white/10 rounded-xl">
                        <ArrowLeft className="h-4 w-4" /> Back
                      </Button>
                      <Button
                        type="submit"
                        fullWidth
                        loading={loading}
                        disabled={pin.length !== 6 || pin !== confirmPin}
                        className="bg-[#1769FF] hover:bg-[#1558DB] text-white rounded-xl"
                      >
                        Create Account
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>

            <p className="mt-8 text-center text-sm text-white/40">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-[#1769FF] hover:text-[#3D85FF] transition-colors">
                Sign in
              </Link>
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
