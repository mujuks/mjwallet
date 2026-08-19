"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Download,
  Calendar,
  SlidersHorizontal,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  X,
  Filter,
} from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";
import { Transaction, TransactionType, TransactionStatus, Currency } from "@/types";
import TransactionItem from "./transaction-item";
import TransactionDetail from "./transaction-detail";

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "TXN-MJ-847291",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.RECEIVE,
    status: TransactionStatus.COMPLETED,
    amount: 45000,
    fee: 0,
    totalAmount: 45000,
    currency: Currency.KES,
    description: "Monthly salary from TechCorp Ltd",
    reference: "Salary Deposit",
    counterpartyName: "TechCorp Ltd",
    createdAt: new Date(Date.now() - 3600000),
    updatedAt: new Date(Date.now() - 3600000),
  },
  {
    id: "TXN-MJ-847290",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.SEND,
    status: TransactionStatus.COMPLETED,
    amount: 2500,
    fee: 15,
    totalAmount: 2515,
    currency: Currency.KES,
    description: "August rent - Westlands Apartments",
    reference: "Rent Payment",
    counterpartyName: "James Mwangi",
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 86400000),
  },
  {
    id: "TXN-MJ-847289",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.CONVERSION,
    status: TransactionStatus.COMPLETED,
    amount: 25,
    fee: 2.5,
    totalAmount: 27.5,
    currency: Currency.USD,
    description: "Converted $25.00 to KES",
    reference: "USD to KES Conversion",
    counterpartyName: "MJ Wallet Exchange",
    exchangeRate: 130.25,
    createdAt: new Date(Date.now() - 172800000),
    updatedAt: new Date(Date.now() - 172800000),
  },
  {
    id: "TXN-MJ-847288",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.PAYMENT,
    status: TransactionStatus.COMPLETED,
    amount: 1200,
    fee: 25,
    totalAmount: 1225,
    currency: Currency.KES,
    description: "August electricity bill",
    reference: "KPLC Electricity",
    counterpartyName: "Kenya Power",
    createdAt: new Date(Date.now() - 259200000),
    updatedAt: new Date(Date.now() - 259200000),
  },
  {
    id: "TXN-MJ-847287",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.SEND,
    status: TransactionStatus.COMPLETED,
    amount: 5000,
    fee: 0,
    totalAmount: 5000,
    currency: Currency.KES,
    description: "Monthly savings contribution",
    reference: "Transfer to Savings",
    counterpartyName: "M-Pesa Savings",
    createdAt: new Date(Date.now() - 345600000),
    updatedAt: new Date(Date.now() - 345600000),
  },
  {
    id: "TXN-MJ-847286",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.RECEIVE,
    status: TransactionStatus.COMPLETED,
    amount: 75,
    fee: 1.5,
    totalAmount: 76.5,
    currency: Currency.USD,
    description: "UI Design project - Client XYZ",
    reference: "Freelance Payment",
    counterpartyName: "XYZ Digital Agency",
    createdAt: new Date(Date.now() - 432000000),
    updatedAt: new Date(Date.now() - 432000000),
  },
  {
    id: "TXN-MJ-847285",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.WITHDRAWAL,
    status: TransactionStatus.COMPLETED,
    amount: 10000,
    fee: 30,
    totalAmount: 10030,
    currency: Currency.KES,
    description: "Withdrawal from KCB ATM - Sarit Centre",
    reference: "ATM Withdrawal",
    counterpartyName: "KCB ATM",
    createdAt: new Date(Date.now() - 518400000),
    updatedAt: new Date(Date.now() - 518400000),
  },
  {
    id: "TXN-MJ-847284",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.DEPOSIT,
    status: TransactionStatus.COMPLETED,
    amount: 20000,
    fee: 0,
    totalAmount: 20000,
    currency: Currency.KES,
    description: "Deposited at Equity Bank branch",
    reference: "Cash Deposit",
    counterpartyName: "Equity Bank",
    createdAt: new Date(Date.now() - 604800000),
    updatedAt: new Date(Date.now() - 604800000),
  },
  {
    id: "TXN-MJ-847283",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.PAYMENT,
    status: TransactionStatus.COMPLETED,
    amount: 2500,
    fee: 50,
    totalAmount: 2550,
    currency: Currency.KES,
    description: "Premium package - September",
    reference: "DSTV Subscription",
    counterpartyName: "DSTV Kenya",
    createdAt: new Date(Date.now() - 691200000),
    updatedAt: new Date(Date.now() - 691200000),
  },
  {
    id: "TXN-MJ-847282",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.FEE,
    status: TransactionStatus.COMPLETED,
    amount: 150,
    fee: 0,
    totalAmount: 150,
    currency: Currency.KES,
    description: "Fee for TXN-MJ-847290",
    reference: "Transaction Fee",
    counterpartyName: "MJ Wallet",
    createdAt: new Date(Date.now() - 691200000),
    updatedAt: new Date(Date.now() - 691200000),
  },
  {
    id: "TXN-MJ-847281",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.SEND,
    status: TransactionStatus.COMPLETED,
    amount: 35,
    fee: 5,
    totalAmount: 40,
    currency: Currency.USD,
    description: "Payment to US supplier",
    reference: "International Transfer",
    counterpartyName: "Global Parts Inc.",
    createdAt: new Date(Date.now() - 777600000),
    updatedAt: new Date(Date.now() - 777600000),
  },
  {
    id: "TXN-MJ-847280",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.RECEIVE,
    status: TransactionStatus.COMPLETED,
    amount: 15000,
    fee: 0,
    totalAmount: 15000,
    currency: Currency.KES,
    description: "Web development project milestone",
    reference: "Client Payment",
    counterpartyName: "Acme Corp",
    createdAt: new Date(Date.now() - 864000000),
    updatedAt: new Date(Date.now() - 864000000),
  },
  {
    id: "TXN-MJ-847279",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.PAYMENT,
    status: TransactionStatus.PENDING,
    amount: 4500,
    fee: 100,
    totalAmount: 4600,
    currency: Currency.KES,
    description: "Strathmore University - Semester 3",
    reference: "School Fees",
    counterpartyName: "Strathmore University",
    createdAt: new Date(Date.now() - 950400000),
    updatedAt: new Date(Date.now() - 950400000),
  },
  {
    id: "TXN-MJ-847278",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.SEND,
    status: TransactionStatus.COMPLETED,
    amount: 800,
    fee: 10,
    totalAmount: 810,
    currency: Currency.KES,
    description: "Water bill shared with roommate",
    reference: "Utility Split",
    counterpartyName: "David Ochieng",
    createdAt: new Date(Date.now() - 1036800000),
    updatedAt: new Date(Date.now() - 1036800000),
  },
  {
    id: "TXN-MJ-847277",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.CONVERSION,
    status: TransactionStatus.COMPLETED,
    amount: 100,
    fee: 5,
    totalAmount: 105,
    currency: Currency.USD,
    description: "Converted $100.00 to KES",
    reference: "USD to KES Conversion",
    counterpartyName: "MJ Wallet Exchange",
    exchangeRate: 129.8,
    createdAt: new Date(Date.now() - 1123200000),
    updatedAt: new Date(Date.now() - 1123200000),
  },
  {
    id: "TXN-MJ-847276",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.WITHDRAWAL,
    status: TransactionStatus.FAILED,
    amount: 5000,
    fee: 0,
    totalAmount: 5000,
    currency: Currency.KES,
    description: "Insufficient funds - transaction reversed",
    reference: "ATM Withdrawal Failed",
    counterpartyName: "Co-op ATM",
    createdAt: new Date(Date.now() - 1209600000),
    updatedAt: new Date(Date.now() - 1209600000),
  },
  {
    id: "TXN-MJ-847275",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.RECEIVE,
    status: TransactionStatus.COMPLETED,
    amount: 50,
    fee: 0,
    totalAmount: 50,
    currency: Currency.USD,
    description: "Refund from Amazon order",
    reference: "Refund",
    counterpartyName: "Amazon.com",
    createdAt: new Date(Date.now() - 1296000000),
    updatedAt: new Date(Date.now() - 1296000000),
  },
  {
    id: "TXN-MJ-847274",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.PAYMENT,
    status: TransactionStatus.COMPLETED,
    amount: 3500,
    fee: 0,
    totalAmount: 3500,
    currency: Currency.KES,
    description: "Fibre monthly subscription",
    reference: "Safaricom Home Internet",
    counterpartyName: "Safaricom PLC",
    createdAt: new Date(Date.now() - 1382400000),
    updatedAt: new Date(Date.now() - 1382400000),
  },
  {
    id: "TXN-MJ-847273",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.SEND,
    status: TransactionStatus.COMPLETED,
    amount: 200,
    fee: 3,
    totalAmount: 203,
    currency: Currency.USD,
    description: "Electronics - New headphones",
    reference: "Online Purchase",
    counterpartyName: "Jumia International",
    createdAt: new Date(Date.now() - 1468800000),
    updatedAt: new Date(Date.now() - 1468800000),
  },
  {
    id: "TXN-MJ-847272",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.DEPOSIT,
    status: TransactionStatus.COMPLETED,
    amount: 50000,
    fee: 0,
    totalAmount: 50000,
    currency: Currency.KES,
    description: "Deposited via M-Pesa Paybill",
    reference: "M-Pesa Deposit",
    counterpartyName: "M-Pesa",
    createdAt: new Date(Date.now() - 1555200000),
    updatedAt: new Date(Date.now() - 1555200000),
  },
  {
    id: "TXN-MJ-847271",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.PAYMENT,
    status: TransactionStatus.COMPLETED,
    amount: 6500,
    fee: 50,
    totalAmount: 6550,
    currency: Currency.KES,
    description: "Jubilee Health Insurance - Monthly",
    reference: "Insurance Premium",
    counterpartyName: "Jubilee Insurance",
    createdAt: new Date(Date.now() - 1641600000),
    updatedAt: new Date(Date.now() - 1641600000),
  },
  {
    id: "TXN-MJ-847270",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.RECEIVE,
    status: TransactionStatus.COMPLETED,
    amount: 120,
    fee: 2,
    totalAmount: 118,
    currency: Currency.USD,
    description: "USDT withdrawal from Binance",
    reference: "Crypto Withdrawal",
    counterpartyName: "Binance",
    createdAt: new Date(Date.now() - 1728000000),
    updatedAt: new Date(Date.now() - 1728000000),
  },
  {
    id: "TXN-MJ-847269",
    walletId: "w1",
    userId: "u1",
    type: TransactionType.SEND,
    status: TransactionStatus.COMPLETED,
    amount: 1500,
    fee: 15,
    totalAmount: 1515,
    currency: Currency.KES,
    description: "Birthday gift for sister",
    reference: "Gift",
    counterpartyName: "Wanjiku Kamau",
    createdAt: new Date(Date.now() - 1814400000),
    updatedAt: new Date(Date.now() - 1814400000),
  },
];

const filterTabs = [
  { key: "all", label: "All" },
  { key: TransactionType.SEND, label: "Sent" },
  { key: TransactionType.RECEIVE, label: "Received" },
  { key: "payments", label: "Payments" },
  { key: TransactionType.CONVERSION, label: "Conversions" },
  { key: TransactionType.FEE, label: "Fees" },
  { key: TransactionType.WITHDRAWAL, label: "Withdrawals" },
  { key: TransactionType.DEPOSIT, label: "Deposits" },
] as const;

type FilterKey = (typeof filterTabs)[number]["key"];

const sortOptions = [
  { key: "date", label: "Date" },
  { key: "amount", label: "Amount" },
  { key: "type", label: "Type" },
] as const;

const ITEMS_PER_PAGE = 8;

type CurrencyFilter = "all" | Currency;

export default function TransactionList() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [currencyFilter, setCurrencyFilter] = useState<CurrencyFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortKey, setSortKey] = useState<(typeof sortOptions)[number]["key"]>(
    "date"
  );
  const [sortAsc, setSortAsc] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const filtered = useMemo(() => {
    let result = [...MOCK_TRANSACTIONS];

    if (activeFilter !== "all") {
      if (activeFilter === "payments") {
        result = result.filter(
          (t) => t.type === TransactionType.PAYMENT
        );
      } else {
        result = result.filter((t) => t.type === activeFilter);
      }
    }

    if (currencyFilter !== "all") {
      result = result.filter((t) => t.currency === currencyFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.id.toLowerCase().includes(q) ||
          t.reference.toLowerCase().includes(q) ||
          (t.counterpartyName && t.counterpartyName.toLowerCase().includes(q)) ||
          (t.description && t.description.toLowerCase().includes(q))
      );
    }

    if (startDate) {
      const s = new Date(startDate).getTime();
      result = result.filter((t) => t.createdAt.getTime() >= s);
    }
    if (endDate) {
      const e = new Date(endDate).getTime() + 86400000;
      result = result.filter((t) => t.createdAt.getTime() <= e);
    }

    result.sort((a, b) => {
      let cmp = 0;
      if (sortKey === "date") {
        cmp = b.createdAt.getTime() - a.createdAt.getTime();
      } else if (sortKey === "amount") {
        cmp = b.amount - a.amount;
      } else if (sortKey === "type") {
        cmp = a.type.localeCompare(b.type);
      }
      return sortAsc ? -cmp : cmp;
    });

    return result;
  }, [
    activeFilter,
    currencyFilter,
    searchQuery,
    sortKey,
    sortAsc,
    startDate,
    endDate,
  ]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paged = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-bold text-gray-900"
        >
          Transaction History
        </motion.h2>
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
        >
          <Download className="w-4 h-4" />
          Export
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="relative"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search by ID, recipient, merchant, or reference..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full pl-10 pr-4 py-3 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF] transition-all placeholder:text-gray-400"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide"
      >
        {filterTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => {
              setActiveFilter(tab.key);
              setCurrentPage(1);
            }}
            className={cn(
              "px-3.5 py-1.5 text-xs font-semibold rounded-full whitespace-nowrap transition-all",
              activeFilter === tab.key
                ? "bg-[#0B1736] text-white shadow-md"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            )}
          >
            {tab.label}
          </button>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="flex items-center gap-2"
      >
        {(["all", Currency.KES, Currency.USD] as const).map((cur) => (
          <button
            key={cur}
            onClick={() => {
              setCurrencyFilter(cur);
              setCurrentPage(1);
            }}
            className={cn(
              "px-3 py-1 text-xs font-medium rounded-lg border transition-all",
              currencyFilter === cur
                ? "border-[#1769FF] bg-[#1769FF]/5 text-[#1769FF]"
                : "border-gray-200 text-gray-500 hover:bg-gray-50"
            )}
          >
            {cur === "all" ? "All Currencies" : cur}
          </button>
        ))}

        <div className="flex-1" />

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-lg border transition-all",
            showFilters
              ? "border-[#1769FF] bg-[#1769FF]/5 text-[#1769FF]"
              : "border-gray-200 text-gray-500 hover:bg-gray-50"
          )}
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Filters
        </button>

        <button
          onClick={() => {
            setSortAsc(!sortAsc);
          }}
          className="flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-all"
        >
          <ArrowUpDown className="w-3.5 h-3.5" />
          Sort: {sortKey}
        </button>
      </motion.div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <label className="text-xs font-medium text-gray-500 block mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF]"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs font-medium text-gray-500 block mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1769FF]/20 focus:border-[#1769FF]"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-1.5">
                  Sort By
                </label>
                <div className="flex gap-2">
                  {sortOptions.map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => setSortKey(opt.key)}
                      className={cn(
                        "px-3 py-1.5 text-xs font-medium rounded-lg border transition-all",
                        sortKey === opt.key
                          ? "border-[#1769FF] bg-[#1769FF]/5 text-[#1769FF]"
                          : "border-gray-200 text-gray-500 hover:bg-gray-50"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
      >
        {paged.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-16 text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Search className="w-7 h-7 text-gray-400" />
            </div>
            <p className="text-sm font-semibold text-gray-900">
              No transactions found
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Try adjusting your filters or search query
            </p>
          </motion.div>
        ) : (
          <>
            {paged.map((tx, i) => (
              <TransactionItem
                key={tx.id}
                transaction={tx}
                index={i}
                onClick={setSelectedTx}
              />
            ))}
          </>
        )}
      </motion.div>

      {totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="flex items-center justify-between"
        >
          <p className="text-xs text-gray-500">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–
            {Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of{" "}
            {filtered.length}
          </p>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={cn(
                  "w-8 h-8 text-xs font-medium rounded-lg transition-all",
                  p === currentPage
                    ? "bg-[#0B1736] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                )}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() =>
                setCurrentPage(Math.min(totalPages, currentPage + 1))
              }
              disabled={currentPage === totalPages}
              className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

      {selectedTx && (
        <TransactionDetail
          transaction={selectedTx}
          isOpen={!!selectedTx}
          onClose={() => setSelectedTx(null)}
        />
      )}
    </div>
  );
}
