import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import ThemeSync from "./theme-sync";
import Script from "next/script";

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
          <Script id="microapp-height-sync" strategy="afterInteractive">
            {`
(function () {
  const APP_ID = "dashboard"; // طابقها مع prop app في IframeHost
  var rafId = null, ro, mo;

  function sendHeight() {
    try {
      var h = Math.max(
        document.documentElement.scrollHeight,
        document.body ? document.body.scrollHeight : 0,
        window.innerHeight
      );
      if (window.parent) {
        window.parent.postMessage({ type: "MICROAPP_HEIGHT", app: APP_ID, height: h }, "*");
      }
    } catch (e) {}
  }

  function schedule() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(sendHeight);
  }

  if (document.readyState === "complete" || document.readyState === "interactive") {
    setTimeout(sendHeight, 0);
  } else {
    window.addEventListener("DOMContentLoaded", sendHeight, { once: true });
  }

  window.addEventListener("resize", schedule);

  try {
    ro = new ResizeObserver(schedule);
    ro.observe(document.documentElement);
  } catch (e) {}

  try {
    mo = new MutationObserver(schedule);
    mo.observe(document.body || document.documentElement, { childList: true, subtree: true, attributes: true });
  } catch (e) {}

  window.addEventListener("message", function (e) {
    if (e && e.data && e.data.type === "HOST_REQUEST_HEIGHT") sendHeight();
  });
})();
            `}
          </Script>
        </ThemeProvider>
      </body>
    </html>
  );
}
