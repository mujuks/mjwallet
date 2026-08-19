import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, message: "Unauthorized", timestamp: new Date().toISOString() },
        { status: 401 }
      );
    }

    const sales = {
      merchant: {
        id: "mrc_mj_001",
        name: "MJ Electronics",
        type: "BUSINESS",
        settlementCycle: "DAILY",
        commissionRate: 0.025,
      },
      today: {
        totalSales: 45200,
        transactionCount: 23,
        averageOrderValue: 1965.22,
        currency: "KES",
      },
      thisWeek: {
        totalSales: 312500,
        transactionCount: 156,
        averageOrderValue: 2003.21,
      },
      thisMonth: {
        totalSales: 1245000,
        transactionCount: 612,
        averageOrderValue: 2034.31,
        comparisonToLastMonth: 12.5,
      },
      pendingSettlement: 89000,
      recentTransactions: [
        { id: "TXN-MJ-M01", customer: "John Kamau", amount: 2500, method: "M-Pesa", time: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
        { id: "TXN-MJ-M02", customer: "Sarah Odhiambo", amount: 3250, method: "Card", time: new Date(Date.now() - 1000 * 60 * 20).toISOString() },
        { id: "TXN-MJ-M03", customer: "James Mwangi", amount: 8000, method: "M-Pesa", time: new Date(Date.now() - 1000 * 60 * 45).toISOString() },
        { id: "TXN-MJ-M04", customer: "Amina Hassan", amount: 1200, method: "Wallet", time: new Date(Date.now() - 1000 * 60 * 60).toISOString() },
        { id: "TXN-MJ-M05", customer: "Kevin Otieno", amount: 5500, method: "M-Pesa", time: new Date(Date.now() - 1000 * 60 * 90).toISOString() },
      ],
      paymentMethods: {
        mpesa: { count: 134, percentage: 58.5, volume: 728000 },
        card: { count: 67, percentage: 29.2, volume: 342000 },
        wallet: { count: 28, percentage: 12.2, volume: 175000 },
      },
      topProducts: [
        { name: "Safaricom Airtime", sales: 342, revenue: 171000 },
        { name: "KPLC Tokens", sales: 218, revenue: 109000 },
        { name: "Water Bill", sales: 156, revenue: 78000 },
        { name: "Internet Bundle", sales: 89, revenue: 44500 },
      ],
      dailyTrend: [
        { day: "Mon", sales: 35000, transactions: 18 },
        { day: "Tue", sales: 42000, transactions: 22 },
        { day: "Wed", sales: 38000, transactions: 19 },
        { day: "Thu", sales: 55000, transactions: 28 },
        { day: "Fri", sales: 48000, transactions: 24 },
        { day: "Sat", sales: 62000, transactions: 31 },
        { day: "Sun", sales: 32500, transactions: 15 },
      ],
    };

    return NextResponse.json(
      {
        success: true,
        data: sales,
        message: "Merchant sales data retrieved successfully",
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
