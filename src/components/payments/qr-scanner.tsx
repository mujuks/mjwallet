"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Camera,
  Keyboard,
  ArrowLeft,
  Check,
  Zap,
  X,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Currency } from "@/types";

type DisplayMode = "display" | "scan" | "manual";

interface QRPaymentData {
  amount: number;
  currency: Currency;
  merchantName: string;
  reference: string;
}

const MOCK_SCAN_RESULT: QRPaymentData = {
  amount: 2500,
  currency: Currency.KES,
  merchantName: "Java House - Westlands",
  reference: "INV-2026-08-1847",
};

export default function QRScanner() {
  const [mode, setMode] = useState<DisplayMode>("display");
  const [displayData, setDisplayData] = useState<QRPaymentData>({
    amount: 2500,
    currency: Currency.KES,
    merchantName: "",
    reference: "",
  });
  const [scanResult, setScanResult] = useState<QRPaymentData | null>(null);
  const [manualInput, setManualInput] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setScanResult(MOCK_SCAN_RESULT);
      setIsScanning(false);
    }, 2000);
  };

  const handleManualSubmit = () => {
    if (manualInput.trim()) {
      setScanResult({
        amount: 0,
        currency: Currency.KES,
        merchantName: "Manual Entry",
        reference: manualInput,
      });
    }
  };

  const qrValue = `mjwallet://pay?amount=${displayData.amount}&currency=${displayData.currency}&merchant=${encodeURIComponent(displayData.merchantName)}&ref=${encodeURIComponent(displayData.reference)}`;

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          {mode !== "display" && (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => {
                setMode("display");
                setScanResult(null);
              }}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </motion.button>
          )}
          <h2 className="text-xl font-bold text-gray-900">
            {mode === "display"
              ? "QR Payment"
              : mode === "scan"
                ? "Scan QR Code"
                : "Enter Code"}
          </h2>
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {mode === "display" && (
          <motion.div
            key="display"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="bg-[#0B1736] rounded-2xl p-6 text-center text-white space-y-5"
            >
              <div className="flex items-center justify-center gap-2">
                <Zap className="w-5 h-5 text-[#1769FF]" />
                <span className="text-sm font-bold tracking-wider">
                  MJ WALLET
                </span>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">PAY</p>
                <p className="text-4xl font-bold tabular-nums">
                  {displayData.currency === "KES" ? "KSh " : "$"}
                  {displayData.amount.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                  })}
                </p>
              </div>

              <div className="bg-white rounded-xl p-5 inline-block mx-auto">
                <QRCodeSVG
                  value={qrValue}
                  size={180}
                  level="H"
                  includeMargin={false}
                  fgColor="#0B1736"
                  bgColor="#FFFFFF"
                />
              </div>

              <div className="space-y-1">
                {displayData.merchantName && (
                  <p className="text-sm text-gray-300">
                    {displayData.merchantName}
                  </p>
                )}
                {displayData.reference && (
                  <p className="text-xs text-gray-500 font-mono">
                    {displayData.reference}
                  </p>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3"
            >
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Customize QR
              </p>
              <div className="space-y-2">
                <input
                  type="number"
                  value={displayData.amount || ""}
                  onChange={(e) =>
                    setDisplayData({
                      ...displayData,
                      amount: parseFloat(e.target.value) || 0,
                    })
                  }
                  placeholder="Amount"
                  className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF]"
                />
                <input
                  type="text"
                  value={displayData.merchantName}
                  onChange={(e) =>
                    setDisplayData({
                      ...displayData,
                      merchantName: e.target.value,
                    })
                  }
                  placeholder="Merchant name (optional)"
                  className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF]"
                />
                <input
                  type="text"
                  value={displayData.reference}
                  onChange={(e) =>
                    setDisplayData({
                      ...displayData,
                      reference: e.target.value,
                    })
                  }
                  placeholder="Reference (optional)"
                  className="w-full px-3 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF]"
                />
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-3">
              <motion.button
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode("scan")}
                className="flex items-center justify-center gap-2 py-4 bg-[#1769FF] text-white font-semibold text-sm rounded-xl hover:bg-[#1769FF]/90 transition-colors shadow-lg shadow-[#1769FF]/20"
              >
                <Camera className="w-5 h-5" />
                Scan QR
              </motion.button>
              <motion.button
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setMode("manual")}
                className="flex items-center justify-center gap-2 py-4 border border-gray-200 text-gray-700 font-semibold text-sm rounded-xl hover:bg-gray-50 transition-colors"
              >
                <Keyboard className="w-5 h-5" />
                Enter Code
              </motion.button>
            </div>
          </motion.div>
        )}

        {mode === "scan" && (
          <motion.div
            key="scan"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            {scanResult ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4"
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-green-100 rounded-full mb-3">
                    <Check className="w-7 h-7 text-green-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    QR Code Detected
                  </h3>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Merchant</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {scanResult.merchantName}
                    </span>
                  </div>
                  {scanResult.amount > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Amount</span>
                      <span className="text-sm font-bold text-gray-900">
                        {scanResult.currency === "KES" ? "KSh " : "$"}
                        {scanResult.amount.toLocaleString()}
                      </span>
                    </div>
                  )}
                  {scanResult.reference && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Reference</span>
                      <span className="text-sm font-mono text-gray-900">
                        {scanResult.reference}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Shield className="w-3.5 h-3.5 text-green-500" />
                  Verified merchant on MJ Wallet
                </div>

                <button className="w-full py-3 bg-[#12B8A6] text-white font-bold text-sm rounded-xl hover:bg-[#12B8A6]/90 transition-colors">
                  Proceed to Pay
                </button>

                <button
                  onClick={() => setScanResult(null)}
                  className="w-full py-3 border border-gray-200 text-sm font-semibold text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Scan Again
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
              >
                <div className="relative aspect-square bg-gray-900 flex items-center justify-center">
                  <div className="absolute inset-8 border-2 border-white/30 rounded-2xl" />

                  <div className="absolute inset-8">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#1769FF] rounded-tl-lg" />
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#1769FF] rounded-tr-lg" />
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#1769FF] rounded-bl-lg" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#1769FF] rounded-br-lg" />
                  </div>

                  {isScanning && (
                    <motion.div
                      animate={{ y: [0, 200, 0] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute left-8 right-8 h-0.5 bg-[#1769FF] shadow-[0_0_12px_rgba(23,105,255,0.6)]"
                    />
                  )}

                  {!isScanning && (
                    <div className="text-center text-white/60">
                      <Camera className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p className="text-sm">
                        Position QR code within the frame
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <button
                    onClick={handleScan}
                    disabled={isScanning}
                    className="w-full py-3 bg-[#1769FF] text-white font-semibold text-sm rounded-xl hover:bg-[#1769FF]/90 disabled:opacity-50 transition-colors"
                  >
                    {isScanning ? "Scanning..." : "Start Scanning"}
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {mode === "manual" && (
          <motion.div
            key="manual"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4"
          >
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gray-100 rounded-full mb-3">
                <Keyboard className="w-7 h-7 text-gray-500" />
              </div>
              <h3 className="text-lg font-bold text-gray-900">
                Enter Payment Code
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Enter the code from the merchant or invoice
              </p>
            </div>

            <input
              type="text"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              placeholder="e.g. MJ-QR-847291"
              className="w-full px-4 py-3 text-center text-lg font-mono font-bold text-gray-900 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF] placeholder:text-gray-300"
            />

            <button
              onClick={handleManualSubmit}
              disabled={!manualInput.trim()}
              className="w-full py-3 bg-[#1769FF] text-white font-semibold text-sm rounded-xl hover:bg-[#1769FF]/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Look Up Code
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
