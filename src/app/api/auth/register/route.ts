import { NextRequest, NextResponse } from "next/server";

function generateId(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let id = "usr_mj_";
  for (let i = 0; i < 8; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

function generateReferralCode(firstName: string): string {
  const prefix = firstName.slice(0, 3).toUpperCase();
  const suffix = Math.floor(1000 + Math.random() * 9000);
  return `MJ-${prefix}-${suffix}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, phoneNumber, firstName, lastName, referralCode } = body;

    const errors: string[] = [];
    if (!firstName) errors.push("firstName is required");
    if (!lastName) errors.push("lastName is required");
    if (!email) errors.push("email is required");
    if (!phoneNumber) errors.push("phoneNumber is required");
    if (!password) errors.push("password is required");

    if (errors.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation failed",
          errors,
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Password too short",
          errors: ["Password must be at least 8 characters"],
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    const userId = generateId();
    const userReferralCode = generateReferralCode(firstName);

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let token = "eyJhbGciOiJIUzI1NiJ9.";
    for (let i = 0; i < 48; i++) token += chars.charAt(Math.floor(Math.random() * chars.length));
    let refreshToken = "eyJhbGciOiJIUzI1NiJ9.";
    for (let i = 0; i < 48; i++) refreshToken += chars.charAt(Math.floor(Math.random() * chars.length));

    const user = {
      id: userId,
      email,
      firstName,
      lastName,
      phoneNumber,
      role: "CUSTOMER",
      isVerified: false,
      isKycComplete: false,
      kycLevel: 0,
      avatarUrl: null,
      referralCode: userReferralCode,
      referredBy: referralCode || null,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json(
      {
        success: true,
        data: {
          user,
          token,
          refreshToken,
          expiresAt: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
        },
        message: "Registration successful. Please verify your phone number.",
        timestamp: new Date().toISOString(),
      },
      { status: 201 }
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
