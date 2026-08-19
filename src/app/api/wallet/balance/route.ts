import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
          timestamp: new Date().toISOString(),
        },
        { status: 401 }
      );
    }

    const balances = {
      wallets: [
        {
          id: "wl_mj_kes_001",
          userId: "usr_mj_001",
          name: "KES Wallet",
          currency: "KES",
          balance: 125450.00,
          availableBalance: 98200.00,
          lockedBalance: 27250.00,
          isActive: true,
          lastTransactionAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
        },
        {
          id: "wl_mj_usd_001",
          userId: "usr_mj_001",
          name: "USD Wallet",
          currency: "USD",
          balance: 850.75,
          availableBalance: 850.75,
          lockedBalance: 0,
          isActive: true,
          lastTransactionAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        },
      ],
      totalKesEquivalent: 236047.50,
      exchangeRate: 130.25,
    };

    return NextResponse.json(
      {
        success: true,
        data: balances,
        message: "Balances retrieved successfully",
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
