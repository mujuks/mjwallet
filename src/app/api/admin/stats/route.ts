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

    const stats = {
      overview: {
        totalUsers: 12847,
        activeUsers: 8934,
        newUsersToday: 47,
        totalTransactions: 156432,
        transactionsToday: 1243,
        totalVolume: { KES: 45200000, USD: 345000 },
        revenue: { KES: 2100000, USD: 16000 },
        pendingPayouts: 2340000,
      },
      growth: {
        userGrowth: 8.2,
        transactionGrowth: 15.3,
        volumeGrowth: 12.1,
        revenueGrowth: 18.7,
      },
      alerts: {
        fraudAlerts: 23,
        pendingKyc: 156,
        pendingPayouts: 42,
        systemAlerts: 3,
      },
      topMerchants: [
        { name: "MJ Electronics", transactions: 1247, volume: "KSh 5.2M" },
        { name: "Safaricom Airtime", transactions: 8934, volume: "KSh 4.5M" },
        { name: "Naivas Supermarket", transactions: 3421, volume: "KSh 3.1M" },
        { name: "Java House", transactions: 2156, volume: "KSh 2.8M" },
        { name: "KPLC Tokens", transactions: 5678, volume: "KSh 2.5M" },
      ],
      transactionBreakdown: {
        sends: { count: 45234, volume: "KSh 18.5M" },
        receives: { count: 38901, volume: "KSh 15.2M" },
        conversions: { count: 12456, volume: "KSh 8.1M" },
        deposits: { count: 28901, volume: "KSh 12.4M" },
        withdrawals: { count: 30940, volume: "KSh 10.8M" },
      },
    };

    return NextResponse.json(
      {
        success: true,
        data: stats,
        message: "Admin stats retrieved successfully",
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
