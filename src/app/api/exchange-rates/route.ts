import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const rate = 130.25;
    const prevRate = 129.80;
    const change = rate - prevRate;
    const changePercent = ((change / prevRate) * 100).toFixed(2);

    const data = {
      fromCurrency: "USD",
      toCurrency: "KES",
      rate,
      inverseRate: Math.round((1 / rate) * 1000000) / 1000000,
      change: Math.round(change * 100) / 100,
      changePercent: parseFloat(changePercent),
      trend: change >= 0 ? "up" : "down",
      provider: "MJ Wallet Internal",
      source: "Central Bank of Kenya",
      validFrom: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      validTo: new Date(Date.now() + 1000 * 60 * 5).toISOString(),
      lastUpdated: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      spread: 0.25,
      history: [
        { date: "2026-08-19", rate: 130.25 },
        { date: "2026-08-18", rate: 129.80 },
        { date: "2026-08-17", rate: 130.00 },
        { date: "2026-08-16", rate: 129.90 },
        { date: "2026-08-15", rate: 129.30 },
        { date: "2026-08-14", rate: 129.60 },
        { date: "2026-08-13", rate: 129.10 },
        { date: "2026-08-12", rate: 128.75 },
        { date: "2026-08-11", rate: 129.00 },
        { date: "2026-08-10", rate: 128.50 },
      ],
    };

    return NextResponse.json(
      {
        success: true,
        data,
        message: "Exchange rate retrieved successfully",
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
