"use client";

import { AuthProvider } from "@maham/api";
import { ThemeProvider } from "@maham/theme/src/providers/theme-provider";
import { type ReactNode } from "react";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <AuthProvider>
      <ThemeProvider>
        {children}
      </ThemeProvider>
    </AuthProvider>
  );
}