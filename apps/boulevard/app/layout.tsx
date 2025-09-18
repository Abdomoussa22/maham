import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import ThemeSync from "./theme-sync";


export const metadata: Metadata = { title: "Boulevard Mangement" };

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
        </ThemeProvider>
      </body>
    </html>
  );
}
