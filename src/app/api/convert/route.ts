import { NextRequest, NextResponse } from "next/server";

const EXCHANGE_RATES: Record<string, number> = {
  "USD-KES": 130.25,
  "KES-USD": 1 / 130.25,
};

const FEE_STRUCTURE: Record<string, { flat: number; percentage: number }> = {
  KES: { flat: 50, percentage: 0 },
  USD: { flat: 2.0, percentage: 0 },
};

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { success: false, message: "Unauthorized", timestamp: new Date().toISOString() },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { fromCurrency, toCurrency, amount, pin } = body;

    if (!fromCurrency || !toCurrency || !amount) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors: ["fromCurrency, toCurrency, and amount are required"],
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    if (fromCurrency === toCurrency) {
      return NextResponse.json(
        {
          success: false,
          message: "Cannot convert same currency",
          errors: ["Source and destination currencies must be different"],
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    if (amount <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid amount",
          errors: ["Amount must be greater than 0"],
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    const rateKey = `${fromCurrency}-${toCurrency}`;
    const rate = EXCHANGE_RATES[rateKey];
    if (!rate) {
      return NextResponse.json(
        {
          success: false,
          message: "Unsupported currency pair",
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    const convertedAmount = Math.round(amount * rate * 100) / 100;
    const feeConfig = FEE_STRUCTURE[fromCurrency] || { flat: 0, percentage: 0 };
    const fee = feeConfig.flat + (feeConfig.percentage > 0 ? amount * feeConfig.percentage : 0);
    const netAmount = Math.round((convertedAmount - (fee * rate)) * 100) / 100;

    const conversionId = `CNV-MJ-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        success: true,
        data: {
          id: conversionId,
          fromCurrency,
          toCurrency,
          fromAmount: amount,
          toAmount: convertedAmount,
          netAmount,
          exchangeRate: rate,
          inverseRate: Math.round((1 / rate) * 1000000) / 1000000,
          fee,
          feeCurrency: fromCurrency,
          estimatedArrival: "Instant",
          createdAt: new Date().toISOString(),
        },
        message: "Conversion calculated successfully",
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
