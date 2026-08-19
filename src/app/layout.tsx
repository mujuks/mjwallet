import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MJ Wallet — Move Money. Manage Life.",
  description:
    "MJ Wallet is a secure multi-currency fintech platform for sending, receiving, and managing money across KES and USD. Move Money. Manage Life.",
  keywords: [
    "fintech",
    "wallet",
    "money transfer",
    "KES",
    "USD",
    "Kenya",
    "mobile money",
    "digital wallet",
  ],
  openGraph: {
    title: "MJ Wallet — Move Money. Manage Life.",
    description:
      "Secure multi-currency wallet for sending, receiving, and managing money.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#F7F9FC] font-sans text-[#0B1736]">
        {children}
      </body>
    </html>
  );
}
