"use client";

import * as React from "react";

type Props = {
  /** عرّف فريد لكل مايكرو-أب — لازم يطابق prop app في IframeHost */
  appId: string;
  /** تهدئة الإرسال بالمللي ثانية */
  debounce?: number;
};

export default function IframeHeightBridge({ appId, debounce = 50 }: Props) {
  React.useEffect(() => {
    let ro: ResizeObserver | null = null;
    let mo: MutationObserver | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const send = () => {
      try {
        const de = document.documentElement;
        const body = document.body;
        const h = Math.max(
          de.scrollHeight,
          body?.scrollHeight ?? 0,
          de.offsetHeight,
          body?.offsetHeight ?? 0,
          de.clientHeight,
          body?.clientHeight ?? 0,
          window.innerHeight
        );
        window.parent?.postMessage(
          { type: "MICROAPP_HEIGHT", app: appId, height: h },
          "*"
        );
      } catch {}
    };

    const sendThrottled = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(send, debounce);
    };

    // initial shots (لأجل الـ fonts/SSR/layout shifts)
    send();
    setTimeout(send, 150);
    setTimeout(send, 600);

    // observers
    try {
      ro = new ResizeObserver(sendThrottled);
      ro.observe(document.documentElement);
      if (document.body) ro.observe(document.body);
    } catch {}

    try {
      mo = new MutationObserver(sendThrottled);
      mo.observe(document.body ?? document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        characterData: true,
      });
    } catch {}

    window.addEventListener("resize", sendThrottled);
    window.addEventListener("load", sendThrottled);

    const onMsg = (e: MessageEvent) => {
      if (e?.data?.type === "HOST_REQUEST_HEIGHT") send();
    };
    window.addEventListener("message", onMsg);

    // أعلن الجاهزية (يفيد مزامنة الثيم من الهوست)
    try {
      window.parent?.postMessage({ type: "IFRAME_READY", app: appId }, "*");
    } catch {}

    return () => {
      if (ro) ro.disconnect();
      if (mo) mo.disconnect();
      window.removeEventListener("resize", sendThrottled);
      window.removeEventListener("load", sendThrottled);
      window.removeEventListener("message", onMsg);
      if (timer) clearTimeout(timer);
    };
  }, [appId, debounce]);

  return null;
}

/** (اختياري) استدعِها من أي مودال عند الفتح/الإغلاق لقفل سكرول الهوست وتوسيط الإطار */
export function notifyHostModal(open: boolean) {
  try {
    window.parent?.postMessage({ type: "IFRAME_MODAL_TOGGLE", open }, "*");
  } catch {}
}
