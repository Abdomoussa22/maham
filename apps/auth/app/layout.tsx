import type { Metadata } from 'next';
import React from 'react';
import './globals.css';
import { Providers } from './providers';
import "@maham/theme/src/styles.css";
import Script from "next/script";

export const metadata: Metadata = {
  title: 'Maham Auth',
  description: 'Authentication service for Maham platform'
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="maham-auth-init" strategy="beforeInteractive">{`
          (function(){
            try{
              var b = localStorage.getItem('maham-brand');
              if (b) document.documentElement.setAttribute('data-brand', b);
              var d = localStorage.getItem('ui_dir');
              if (d) document.documentElement.setAttribute('dir', d);
            }catch(e){}
          })();
        `}</Script>
      </head>
      <body suppressHydrationWarning>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
