"use client";

import { AuthProvider } from "@maham/api";
import { ThemeProvider } from "@maham/theme/src/providers/theme-provider";
import { type ReactNode } from "react";
import ClientOnly from "./components/ClientOnly";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ClientOnly>
      <AuthProvider>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </AuthProvider>
    </ClientOnly>
  );
}