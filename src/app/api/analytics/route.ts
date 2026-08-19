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

    const analytics = {
      period: "August 2026",
      summary: {
        totalIncome: 85000,
        totalExpenses: 42500,
        netSavings: 42500,
        transactionCount: 47,
        avgTransactionValue: 1808.51,
      },
      currencies: {
        KES: {
          balance: 125450,
          income: 62000,
          expenses: 35000,
          topCategories: [
            { name: "Food & Dining", amount: 15200, percentage: 43.4 },
            { name: "Transport", amount: 12300, percentage: 35.1 },
            { name: "Bills & Utilities", amount: 7500, percentage: 21.4 },
          ],
        },
        USD: {
          balance: 850.75,
          income: 230,
          expenses: 75,
          topCategories: [
            { name: "Subscriptions", amount: 45, percentage: 60 },
            { name: "Online Shopping", amount: 30, percentage: 40 },
          ],
        },
      },
      weeklyTrend: [
        { week: "Week 1", income: 21250, expenses: 10625 },
        { week: "Week 2", income: 21250, expenses: 10625 },
        { week: "Week 3", income: 21250, expenses: 10625 },
        { week: "Week 4", income: 21250, expenses: 10625 },
      ],
      monthlyTrend: [
        { month: "Apr", income: 72000, expenses: 38000 },
        { month: "May", income: 78000, expenses: 41000 },
        { month: "Jun", income: 81000, expenses: 39500 },
        { month: "Jul", income: 80000, expenses: 46500 },
        { month: "Aug", income: 85000, expenses: 42500 },
      ],
      savingsRate: 50,
      budgetAdherence: 87,
    };

    return NextResponse.json(
      {
        success: true,
        data: analytics,
        message: "Analytics retrieved successfully",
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
