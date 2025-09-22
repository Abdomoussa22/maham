// import type { Metadata } from "next";
// import { ThemeProvider } from "next-themes";
// import "./globals.css";
// import ThemeSync from "./theme-sync";
// import { Toaster } from "@maham/ui";

// export const metadata: Metadata = { title: "Boulevard Mangement" };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body >
//         <ThemeProvider
//           attribute="class"
//           defaultTheme="system"
//           enableSystem
//           storageKey="maham-theme"
//         >
//           <ThemeSync />
//           {children}
//           <Toaster position="top-right" />
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import ThemeSync from "./theme-sync";
import { Toaster } from "@maham/ui";
import Script from "next/script";
import { Providers } from "./providers";
import "@maham/theme/src/styles.css";

export const metadata: Metadata = { title: "Boulevard Mangement" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="maham-boulevard-init" strategy="beforeInteractive">{`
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
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            storageKey="maham-theme"
          >
            <ThemeSync />
            {children}
            <Toaster position="top-right" />

          {/* Sync iframe height with host (no logic changes elsewhere) */}
     
          {/* =============================================================== */}
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
