import { NextRequest, NextResponse } from "next/server";

const processedIds = new Set<string>();

function generateTxId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let id = "TXN-MJ-";
  for (let i = 0; i < 6; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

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
    const { recipientIdentifier, amount, currency, description, pin, idempotencyKey } = body;

    if (idempotencyKey && processedIds.has(idempotencyKey)) {
      return NextResponse.json(
        {
          success: false,
          message: "Duplicate request",
          errors: ["This transaction has already been processed"],
          timestamp: new Date().toISOString(),
        },
        { status: 409 }
      );
    }

    const errors: string[] = [];
    if (!recipientIdentifier) errors.push("recipientIdentifier is required");
    if (!amount || amount <= 0) errors.push("amount must be greater than 0");
    if (!currency) errors.push("currency is required");
    if (!pin) errors.push("pin is required");

    if (errors.length > 0) {
      return NextResponse.json(
        { success: false, message: "Validation failed", errors, timestamp: new Date().toISOString() },
        { status: 400 }
      );
    }

    if (pin !== "123456") {
      return NextResponse.json(
        { success: false, message: "Invalid PIN", errors: ["Transaction PIN is incorrect"], timestamp: new Date().toISOString() },
        { status: 403 }
      );
    }

    const fee = currency === "KES" ? 15 : 0.5;
    const transactionId = generateTxId();

    if (idempotencyKey) processedIds.add(idempotencyKey);

    const transaction = {
      id: transactionId,
      walletId: currency === "KES" ? "wl_mj_kes_001" : "wl_mj_usd_001",
      userId: "usr_mj_001",
      type: "SEND",
      status: "COMPLETED",
      amount,
      fee,
      totalAmount: amount + fee,
      currency,
      description: description || `Payment to ${recipientIdentifier}`,
      reference: `REF-${Date.now()}`,
      counterpartyName: recipientIdentifier,
      completedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(
      {
        success: true,
        data: { transaction, remainingBalance: currency === "KES" ? 98200 - amount - fee : 850.75 - amount - fee },
        message: "Transfer completed successfully",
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
