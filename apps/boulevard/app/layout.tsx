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
          <Script id="microapp-height-sync" strategy="afterInteractive">
            {`(function () { const APP_ID = "boulevard"; // غيّره لو اسم app مختلف في IframeHost var ro, mo; function sendHeight() { try {
            var h = Math.max(
           document.documentElement.scrollHeight,
           document.body ? document.body.scrollHeight : 0,
           window.innerHeight
          );
           window.parent && window.parent.postMessage(
          { type: "MICROAPP_HEIGHT", app: APP_ID, height: h },
          "*"
           );
           } catch (e) {}
            }
          // أرسل فور التحميل
         if (document.readyState === "complete" || document.readyState === "interactive") {
         setTimeout(sendHeight, 0);
         } else {
         window.addEventListener("DOMContentLoaded", sendHeight, { once: true });
         }
       // راقب تغيّر الحجم والمحتوى
        try {
        ro = new ResizeObserver(function () { sendHeight(); });
       ro.observe(document.documentElement);
       }  catch (e) {}
      try {
      mo = new MutationObserver(function () { sendHeight(); });
      mo.observe(document.body || document.documentElement, { childList: true, subtree: true, attributes: true });
     } catch (e) {}
     window.addEventListener("resize", sendHeight);
     // لو المضيف طلب الارتفاع
     window.addEventListener("message", function (e) {
      if (e && e.data && e.data.type === "HOST_REQUEST_HEIGHT") { sendHeight(); }
     });
})();
            `}
          </Script>
          {/* =============================================================== */}
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
