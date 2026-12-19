import type { Metadata } from "next";
import type { ReactNode } from "react";
import { loadConfig } from "@/config/env";
import "./globals.css";

const { siteName } = loadConfig();

export const metadata: Metadata = {
  title: siteName,
  description: `Welcome to ${siteName}.`,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
