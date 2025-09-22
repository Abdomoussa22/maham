import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import ThemeSync from "./theme-sync";
import Script from "next/script";
import {IframeHeightBridge} from "@maham/ui";

export const metadata: Metadata = { title: "Dashboard" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="maham-theme"
        >
          <ThemeSync />
          {children}

          {/* Sync iframe height with host (no logic changes elsewhere) */}
          <IframeHeightBridge appId="dashboard" />
        </ThemeProvider>
      </body>
    </html>
  );
}
