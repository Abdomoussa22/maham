"use client";

import * as React from "react";
import { MICRO_APPS } from "../../_config";

type Props = {
  app: string;
  src: string;
};

export default function IframeHost({ app, src }: Props) {
  const ref = React.useRef<HTMLIFrameElement | null>(null);

  // ابعت ثيم/اتجاه/براند للميكرو-أب عند الجاهزية وأي تغيّر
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

    // أول ما الـ iframe يخلص تحميل
    const onLoad = () => sendTheme();
    const iframe = ref.current;
    iframe?.addEventListener("load", onLoad);

    // راقب تغيّرات الـ class/attributes على <html>
    const mo = new MutationObserver(sendTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "dir", "data-brand"],
    });

    // لو الميكرو-أب طلب الثيم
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

  return (
    <div className="h-[calc(100vh-var(--navbar-height))] w-full">
      <iframe
        ref={ref}
        title={`${app} micro-app`}
        src={src}
        className="h-full w-full border-0"
        // تحسينات اختيارية
        allow="clipboard-read; clipboard-write"
      />
    </div>
  );
}
