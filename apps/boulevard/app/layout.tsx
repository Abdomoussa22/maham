import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import ThemeSync from "./theme-sync";
import { Toaster } from "@maham/ui";
import { IframeHeightBridge } from "@maham/ui";
import Script from "next/script";
import { Providers } from "./providers";
import "@maham/theme/src/styles.css";

export const metadata: Metadata = { title: "Boulevard Mangement" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem storageKey="maham-theme">
          <ThemeSync />
          {children}
          <Toaster position="top-right" />
          {/* Sync iframe height with host (no logic changes elsewhere) */}
          <IframeHeightBridge appId="boulevard" />
        </ThemeProvider>
      </body>
    </html>
  );
}
