import { NextRequest, NextResponse } from "next/server";

const MOCK_TRANSACTIONS = [
  { id: "TXN-MJ-A1B2C3", type: "SEND", status: "COMPLETED", amount: 5000, fee: 15, totalAmount: 5015, currency: "KES", description: "Rent Payment", counterpartyName: "John Kamau", createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
  { id: "TXN-MJ-D4E5F6", type: "RECEIVE", status: "COMPLETED", amount: 25000, fee: 0, totalAmount: 25000, currency: "KES", description: "Freelance Payment", counterpartyName: "Sarah Odhiambo", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
  { id: "TXN-MJ-G7H8I9", type: "CONVERSION", status: "COMPLETED", amount: 13025, fee: 50, totalAmount: 13075, currency: "KES", description: "KES to USD Conversion", counterpartyName: null, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString() },
  { id: "TXN-MJ-J1K2L3", type: "SEND", status: "COMPLETED", amount: 250, fee: 0.5, totalAmount: 250.5, currency: "USD", description: "Freelance Payout", counterpartyName: "Alice Wanjiku", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
  { id: "TXN-MJ-M4N5O6", type: "RECEIVE", status: "PENDING", amount: 10000, fee: 0, totalAmount: 10000, currency: "KES", description: "M-Pesa Deposit", counterpartyName: "M-Pesa", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString() },
  { id: "TXN-MJ-P7Q8R9", type: "WITHDRAWAL", status: "COMPLETED", amount: 20000, fee: 25, totalAmount: 20025, currency: "KES", description: "KCB Bank Withdrawal", counterpartyName: "KCB Bank", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString() },
  { id: "TXN-MJ-S1T2U3", type: "SEND", status: "COMPLETED", amount: 8000, fee: 15, totalAmount: 8015, currency: "KES", description: "Electricity Bill", counterpartyName: "KPLC", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString() },
  { id: "TXN-MJ-V4W5X6", type: "DEPOSIT", status: "COMPLETED", amount: 50000, fee: 0, totalAmount: 50000, currency: "KES", description: "Bank Transfer Deposit", counterpartyName: "Equity Bank", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString() },
  { id: "TXN-MJ-Y7Z8A9", type: "SEND", status: "FAILED", amount: 15000, fee: 15, totalAmount: 15015, currency: "KES", description: "Failed Transfer", counterpartyName: "Kevin Otieno", failureReason: "Insufficient funds", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString() },
  { id: "TXN-MJ-B0C1D2", type: "SEND", status: "COMPLETED", amount: 350, fee: 0.5, totalAmount: 350.5, currency: "USD", description: "International Transfer", counterpartyName: "James Mwangi", createdAt: new Date(Date.now() - 1000 * 60 * 60 * 168).toISOString() },
];

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, message: "Unauthorized", timestamp: new Date().toISOString() },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const type = searchParams.get("type");
    const status = searchParams.get("status");
    const currency = searchParams.get("currency");
    const search = searchParams.get("search");

    let filtered = [...MOCK_TRANSACTIONS];

    if (type) filtered = filtered.filter((tx) => tx.type === type.toUpperCase());
    if (status) filtered = filtered.filter((tx) => tx.status === status.toUpperCase());
    if (currency) filtered = filtered.filter((tx) => tx.currency === currency.toUpperCase());
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (tx) =>
          tx.description.toLowerCase().includes(q) ||
          (tx.counterpartyName && tx.counterpartyName.toLowerCase().includes(q)) ||
          tx.id.toLowerCase().includes(q)
      );
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const start = (page - 1) * limit;
    const data = filtered.slice(start, start + limit);

    return NextResponse.json(
      {
        success: true,
        data,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrevious: page > 1,
        },
        message: "Transactions retrieved successfully",
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Internal server error", timestamp: new Date().toISOString() },
      { status: 500 }
    );
  }
}
