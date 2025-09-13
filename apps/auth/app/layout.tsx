<<<<<<< Updated upstream
import type { Metadata } from 'next';
import React from 'react';
import './globals.css';

export const metadata: Metadata = { title: 'auth', description: 'auth app' };
=======
import "./globals.css";
import type { Metadata } from "next";
import React from "react";
export const metadata: Metadata = { title: "auth", description: "auth app" };
>>>>>>> Stashed changes
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
<<<<<<< Updated upstream
    <html lang='en'>
=======
    <html lang="en">
>>>>>>> Stashed changes
      <body>{children}</body>
    </html>
  );
}
