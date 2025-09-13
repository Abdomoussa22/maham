"use client";

import * as React from "react";

export default function ThemeSync() {
  React.useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.data?.type === "HOST_THEME_SYNC") {
        const { theme, dir, brand } = e.data as {
          theme?: "light" | "dark";
          dir?: "ltr" | "rtl";
          brand?: string;
        };
        const html = document.documentElement;
        if (theme) html.classList.toggle("dark", theme === "dark");
        if (dir) html.setAttribute("dir", dir);
        if (brand) html.setAttribute("data-brand", brand);
      }
    };
    window.addEventListener("message", onMsg);

    // اطلب الحالة من الـ host عند جاهزية الـ iframe
    try {
      parent?.postMessage({ type: "IFRAME_READY" }, "*");
    } catch {}

    return () => window.removeEventListener("message", onMsg);
  }, []);

  return null;
}
