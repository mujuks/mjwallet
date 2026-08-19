"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Send,
  Bot,
  User,
  Sparkles,
  TrendingUp,
  DollarSign,
  ArrowRightLeft,
  PiggyBank,
  BarChart3,
  Lightbulb,
  Copy,
  Check,
  X,
} from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn, formatCurrency } from "@/lib/utils"
import { Currency } from "@/types"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  visualization?: VizData
}

type VizData = {
  type: "bar" | "stat" | "table"
  data: Record<string, unknown>[]
  title?: string
}

const SUGGESTED_QUESTIONS = [
  { icon: DollarSign, text: "How much did I spend in KES this month?", color: "bg-electric/10 text-electric" },
  { icon: Wallet, text: "How much USD do I have?", color: "bg-success/10 text-success" },
  { icon: ArrowRightLeft, text: "Convert KSh 50,000 to dollars", color: "bg-teal/10 text-teal" },
  { icon: BarChart3, text: "What percentage of my income went to expenses?", color: "bg-warning/10 text-amber-700" },
  { icon: PiggyBank, text: "How much have I saved in USD?", color: "bg-navy/10 text-navy" },
]

function Wallet(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </svg>
  )
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "Hello! I'm your MJ Wallet AI assistant. I can help you understand your finances, track spending, convert currencies, and provide insights. What would you like to know?",
    timestamp: new Date(Date.now() - 60000),
  },
]

const PROACTIVE_INSIGHTS = [
  {
    title: "Spending Alert",
    description: "Your KES spending is 23% higher than last month. Consider reviewing your subscriptions.",
    type: "warning" as const,
    icon: TrendingUp,
  },
  {
    title: "Savings Goal",
    description: "You're 78% towards your USD savings goal of $5,000. Keep it up!",
    type: "success" as const,
    icon: PiggyBank,
  },
  {
    title: "Currency Tip",
    description: "The USD/KES rate is favorable right now. Converting $200 would save you ~KSh 1,500 compared to last week.",
    type: "info" as const,
    icon: ArrowRightLeft,
  },
]

const MOCK_RESPONSES: Record<string, { content: string; visualization?: VizData }> = {
  spend: {
    content: "Here's your KES spending breakdown for this month:",
    visualization: {
      type: "bar",
      title: "KES Spending - This Month",
      data: [
        { category: "Rent", amount: 45000 },
        { category: "Food", amount: 28500 },
        { category: "Transport", amount: 12000 },
        { category: "Utilities", amount: 8500 },
        { category: "Shopping", amount: 15200 },
        { category: "Other", amount: 6800 },
      ],
    },
  },
  usd: {
    content: "You currently have $2,450.00 in your USD wallet. Here's the breakdown:",
    visualization: {
      type: "stat",
      data: [
        { label: "Available Balance", value: "$2,450.00" },
        { label: "Locked Balance", value: "$0.00" },
        { label: "This Month's Deposits", value: "$1,200.00" },
        { label: "This Month's Withdrawals", value: "$350.00" },
      ],
    },
  },
  convert: {
    content: "At the current exchange rate of KSh 130.25 / $1, here's your conversion:",
    visualization: {
      type: "stat",
      data: [
        { label: "You Send", value: "KSh 50,000" },
        { label: "Exchange Rate", value: "1 USD = KSh 130.25" },
        { label: "You Receive", value: "$383.88" },
        { label: "Conversion Fee", value: "KSh 50" },
        { label: "Net Amount", value: "$383.50" },
      ],
    },
  },
  percentage: {
    content: "Here's your income vs expense ratio for this month:",
    visualization: {
      type: "table",
      title: "Income vs Expenses",
      data: [
        { metric: "Total Income", kes: "KSh 172,000", usd: "$1,320" },
        { metric: "Total Expenses", kes: "KSh 116,000", usd: "$420" },
        { metric: "Savings Rate", kes: "32.6%", usd: "68.2%" },
        { metric: "Expense Ratio", kes: "67.4%", usd: "31.8%" },
      ],
    },
  },
  saved: {
    content: "Your USD savings progress:",
    visualization: {
      type: "stat",
      data: [
        { label: "Current USD Savings", value: "$2,450.00" },
        { label: "Savings Goal", value: "$5,000.00" },
        { label: "Progress", value: "49.0%" },
        { label: "Monthly Contribution", value: "$500.00" },
        { label: "Estimated Completion", value: "~5.1 months" },
      ],
    },
  },
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-2">
      <div className="flex items-center gap-1.5 rounded-2xl bg-bg px-4 py-3">
        <Bot className="h-4 w-4 text-electric" />
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-electric"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function VisualizationCard({ visualization }: { visualization: VizData }) {
  if (visualization.type === "bar") {
    const maxVal = Math.max(...visualization.data.map((d) => (d.amount as number) || 0))
    return (
      <div className="mt-3 rounded-xl border border-gray-100 p-4">
        {visualization.title && (
          <p className="text-xs font-medium text-text-muted mb-3">{visualization.title}</p>
        )}
        <div className="space-y-2">
          {visualization.data.map((item, i) => {
            const amount = (item.amount as number) || 0
            const percentage = (amount / maxVal) * 100
            return (
              <div key={i} className="flex items-center gap-3">
                <span className="w-20 text-xs text-text-muted truncate">{item.category as string}</span>
                <div className="flex-1 h-5 overflow-hidden rounded-full bg-gray-100">
                  <motion.div
                    className="h-full rounded-full bg-electric"
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                  />
                </div>
                <span className="w-20 text-right text-xs font-semibold text-text-primary">
                  KSh {amount.toLocaleString()}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  if (visualization.type === "stat") {
    return (
      <div className="mt-3 rounded-xl border border-gray-100 p-4">
        <div className="space-y-2">
          {visualization.data.map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="text-sm text-text-muted">{item.label as string}</span>
              <span className="text-sm font-semibold text-text-primary">{item.value as string}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (visualization.type === "table") {
    return (
      <div className="mt-3 rounded-xl border border-gray-100 p-4">
        {visualization.title && (
          <p className="text-xs font-medium text-text-muted mb-3">{visualization.title}</p>
        )}
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="pb-2 text-left text-xs font-medium text-text-muted">Metric</th>
              <th className="pb-2 text-right text-xs font-medium text-text-muted">KES</th>
              <th className="pb-2 text-right text-xs font-medium text-text-muted">USD</th>
            </tr>
          </thead>
          <tbody>
            {visualization.data.map((row, i) => (
              <tr key={i} className="border-b border-gray-50 last:border-0">
                <td className="py-2 font-medium text-text-primary">{row.metric as string}</td>
                <td className="py-2 text-right text-electric">{row.kes as string}</td>
                <td className="py-2 text-right text-success">{row.usd as string}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return null
}

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  const handleSend = (text?: string) => {
    const query = text || input.trim()
    if (!query) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: query,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const lowerQuery = query.toLowerCase()
      let responseKey = ""

      if (lowerQuery.includes("spend") || lowerQuery.includes("expense")) responseKey = "spend"
      else if (lowerQuery.includes("usd") || lowerQuery.includes("dollar")) responseKey = "usd"
      else if (lowerQuery.includes("convert") || lowerQuery.includes("exchange")) responseKey = "convert"
      else if (lowerQuery.includes("percentage") || lowerQuery.includes("income")) responseKey = "percentage"
      else if (lowerQuery.includes("saved") || lowerQuery.includes("saving")) responseKey = "saved"

      const mockResponse = MOCK_RESPONSES[responseKey]
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: mockResponse?.content || `Based on your query "${query}", here's what I found:\n\nYour total balance across all wallets is KSh 125,450 + $850. You've had 23 transactions this month with a net positive flow. Would you like more details on any specific area?`,
        timestamp: new Date(),
        visualization: mockResponse?.visualization,
      }

      setIsTyping(false)
      setMessages((prev) => [...prev, aiMessage])
    }, 1500)
  }

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text).catch(() => {})
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-navy to-electric text-white shadow-lg shadow-electric/30 md:bottom-8"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-40 right-6 z-50 w-[420px] max-w-[calc(100vw-3rem)] md:bottom-24"
          >
            <Card variant="default" className="overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="bg-gradient-to-r from-navy to-electric p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-teal" />
                    <h3 className="font-semibold text-white">MJ Wallet AI Assistant</h3>
                  </div>
                  <Badge variant="info" size="sm">Beta</Badge>
                </div>
                <p className="text-xs text-white/60 mt-1">Powered by AI - Move Money. Manage Life.</p>
              </div>

              {/* Messages */}
              <div className="h-[400px] overflow-y-auto p-4 space-y-4">
                <AnimatePresence mode="popLayout">
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn("flex gap-3", msg.role === "user" && "flex-row-reverse")}
                    >
                      <div className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                        msg.role === "assistant" ? "bg-electric/10" : "bg-navy/10"
                      )}>
                        {msg.role === "assistant" ? (
                          <Bot className="h-4 w-4 text-electric" />
                        ) : (
                          <User className="h-4 w-4 text-navy" />
                        )}
                      </div>
                      <div className={cn(
                        "max-w-[80%] rounded-2xl px-4 py-3 relative group",
                        msg.role === "assistant" ? "bg-bg rounded-tl-sm" : "bg-electric text-white rounded-tr-sm"
                      )}>
                        <p className={cn("text-sm whitespace-pre-wrap", msg.role === "assistant" ? "text-text-primary" : "text-white")}>
                          {msg.content}
                        </p>
                        {msg.visualization && <VisualizationCard visualization={msg.visualization} />}
                        <div className="flex items-center justify-between mt-2">
                          <span className={cn("text-[10px]", msg.role === "assistant" ? "text-text-muted" : "text-white/60")}>
                            {msg.timestamp.toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" })}
                          </span>
                          {msg.role === "assistant" && (
                            <button
                              onClick={() => handleCopy(msg.content, msg.id)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-md bg-white border border-gray-200 shadow-sm"
                            >
                              {copiedId === msg.id ? <Check className="h-3 w-3 text-success" /> : <Copy className="h-3 w-3 text-text-muted" />}
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {isTyping && <TypingIndicator />}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggested Questions */}
              {messages.length <= 2 && (
                <div className="px-4 pb-2">
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTED_QUESTIONS.map((q, i) => (
                      <motion.button
                        key={i}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * i }}
                        onClick={() => handleSend(q.text)}
                        className={cn(
                          "flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium transition-colors hover:opacity-80",
                          q.color
                        )}
                      >
                        <q.icon className="h-3.5 w-3.5" />
                        {q.text}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input */}
              <div className="border-t border-gray-100 p-3">
                <form
                  onSubmit={(e) => { e.preventDefault(); handleSend() }}
                  className="flex items-center gap-2"
                >
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me anything about your finances..."
                    className="flex-1"
                  />
                  <Button
                    type="submit"
                    size="icon"
                    disabled={!input.trim() || isTyping}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>

              {/* Proactive Insights Panel */}
              {messages.length <= 2 && (
                <div className="border-t border-gray-100 p-4 space-y-3">
                  <p className="text-xs font-semibold text-text-primary flex items-center gap-1">
                    <Lightbulb className="h-3.5 w-3.5 text-warning" /> Proactive Insights
                  </p>
                  {PROACTIVE_INSIGHTS.map((insight, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 * i }}
                      className={cn(
                        "rounded-lg border p-2.5",
                        insight.type === "warning" && "border-warning/20 bg-warning/5",
                        insight.type === "success" && "border-success/20 bg-success/5",
                        insight.type === "info" && "border-electric/20 bg-electric/5"
                      )}
                    >
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <insight.icon className={cn(
                          "h-3 w-3",
                          insight.type === "warning" && "text-warning",
                          insight.type === "success" && "text-success",
                          insight.type === "info" && "text-electric"
                        )} />
                        <span className="text-[11px] font-semibold text-text-primary">{insight.title}</span>
                      </div>
                      <p className="text-[11px] text-text-muted leading-relaxed">{insight.description}</p>
                    </motion.div>
                  ))}
                </div>
              )}
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
