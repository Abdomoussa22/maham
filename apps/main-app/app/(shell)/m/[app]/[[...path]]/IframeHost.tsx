
"use client";

import * as React from "react";

type Props = {
  app: string;
  src: string;
};

export default function IframeHost({ app, src }: Props) {
  const ref = React.useRef<HTMLIFrameElement | null>(null);
  // ارتفاع افتراضي آمن (ما يخليش الميكرو-أب يختفي لو ما جاش أي رسالة)
  const [frameH, setFrameH] = React.useState<string>(
    "calc(100vh - var(--navbar-height, 64px))"
  );

  // ===== مزامنة الثيم/الاتجاه/البراند (نفس منطقك) =====
  React.useEffect(() => {
    const sendTheme = () => {
      const html = document.documentElement;
      const theme = html.classList.contains("dark") ? "dark" : "light";
      const dir = html.getAttribute("dir") ?? "ltr";
      const brand = html.getAttribute("data-brand") ?? "violet";
      ref.current?.contentWindow?.postMessage(
        { type: "HOST_THEME_SYNC", theme, dir, brand },
        "*"
      );
    };

    const iframe = ref.current;
    const onLoad = () => {
      // أبعث الثيم فور التحميل
      sendTheme();
      // اطلب اختيارياً من الميكرو-أب إنه يرسل الارتفاع الحالي
      ref.current?.contentWindow?.postMessage(
        { type: "HOST_REQUEST_HEIGHT", app },
        "*"
      );
    };
    iframe?.addEventListener("load", onLoad);

    const mo = new MutationObserver(sendTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "dir", "data-brand"],
    });

    const onMsg = (e: MessageEvent) => {
      if (e.data?.type === "IFRAME_READY") sendTheme();
    };
    window.addEventListener("message", onMsg);

    return () => {
      iframe?.removeEventListener("load", onLoad);
      mo.disconnect();
      window.removeEventListener("message", onMsg);
    };
  }, []);

  // ===== استقبال ارتفاع الميكرو-أب (اختياري، مع fallback) =====
  React.useEffect(() => {
    let origin: string | null = null;
    try {
      origin = new URL(src).origin;
    } catch {
      origin = null;
    }

    const onHeight = (e: MessageEvent) => {
      // فلترة بسيطة للرسائل
      if (origin && e.origin !== origin) return;
      const msg = e.data;
      if (!msg || msg.app !== app) return;

      if (msg.type === "MICROAPP_HEIGHT") {
        const h = Math.max(Number(msg.height) || 0, 200);
        setFrameH(`${h}px`);
      }
    };

    window.addEventListener("message", onHeight);
    return () => window.removeEventListener("message", onHeight);
  }, [app, src]);

  return (
    // ما بنسبّتش ارتفاع الحاوية عشان يخلي الاسكرول في المين-أب
    <div className="w-full">
      <iframe
        ref={ref}
        title={`${app} micro-app`}
        src={src}
        className="block w-full border-0"
        // منع سكروول داخلي (لو الارتفاع اتظبط)
        scrolling="no"
        style={{ height: frameH }}
        allow="clipboard-read; clipboard-write"
      />
    </div>
  );
}
