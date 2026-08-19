import { NextRequest, NextResponse } from "next/server";

const MOCK_USER = {
  id: "usr_mj_001",
  email: "maxwell@email.com",
  firstName: "Maxwell",
  lastName: "Ochieng",
  phoneNumber: "+254712345678",
  role: "CUSTOMER",
  isVerified: true,
  isKycComplete: true,
  kycLevel: 3,
  avatarUrl: null,
  referralCode: "MJ-MAX-2026",
  isActive: true,
  createdAt: "2026-01-15T08:30:00Z",
};

function generateToken(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let token = "eyJhbGciOiJIUzI1NiJ9.";
  for (let i = 0; i < 48; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email and password are required",
          errors: ["email is required", "password is required"],
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    if (email !== MOCK_USER.email || password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid credentials",
          errors: ["Email or password is incorrect"],
          timestamp: new Date().toISOString(),
        },
        { status: 401 }
      );
    }

    const token = generateToken();
    const refreshToken = generateToken();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();

    return NextResponse.json(
      {
        success: true,
        data: {
          user: MOCK_USER,
          token,
          refreshToken,
          expiresAt,
        },
        message: "Login successful",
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
