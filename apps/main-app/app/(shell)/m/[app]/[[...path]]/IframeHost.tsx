// "use client";
// import * as React from "react";
// type Props = {
//   app: string;   // معرّف المايكرو-أب
//   src: string;   // رابط صفحة المايكرو-أب
// };

// export default function IframeHost({ app, src }: Props) {
//   const iframeRef = React.useRef<HTMLIFrameElement | null>(null);

//   // ارتفاع المحتوى القادم من المايكرو-أب
//   const [contentHeight, setContentHeight] = React.useState<number | null>(null);
//   // Fallback = ارتفاع الشاشة (يتحدث مع تغيير حجم النافذة)
//   const [vh, setVh] = React.useState<number>(
//     typeof window !== "undefined" ? window.innerHeight : 800
//   );

//   // حدّث قيمة vh عند الريسايز
//   React.useEffect(() => {
//     const onResize = () => setVh(window.innerHeight || document.documentElement.clientHeight || 800);
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   // إرسال الثيم/الاتجاه/البراند للمايكرو-أب
//   React.useEffect(() => {
//     const sendTheme = () => {
//       const html = document.documentElement;
//       const theme = html.classList.contains("dark") ? "dark" : "light";
//       const dir = html.getAttribute("dir") ?? "ltr";
//       const brand = html.getAttribute("data-brand") ?? "violet";
//       iframeRef.current?.contentWindow?.postMessage(
//         { type: "HOST_THEME_SYNC", theme, dir, brand },
//         "*"
//       );
//     };

//     const requestHeight = () => {
//       iframeRef.current?.contentWindow?.postMessage(
//         { type: "HOST_REQUEST_HEIGHT" },
//         "*"
//       );
//     };

//     const onLoad = () => {
//       // أول ما الـ iframe يحمّل: ابعت الثيم واطلب الارتفاع عدّة مرات (لتفادي سباق التهيئة)
//       sendTheme();
//       requestHeight();
//       setTimeout(requestHeight, 120);
//       setTimeout(requestHeight, 400);
//       setTimeout(requestHeight, 1000);
//     };

//     const iframe = iframeRef.current;
//     iframe?.addEventListener("load", onLoad);

//     // راقب تغيّرات السمات على <html> لمزامنة الثيم تلقائيًا
//     const mo = new MutationObserver(sendTheme);
//     mo.observe(document.documentElement, {
//       attributes: true,
//       attributeFilter: ["class", "dir", "data-brand"],
//     });

//     // استقبل رسائل من المايكرو-أب
//     const onMsg = (e: MessageEvent) => {
//       const d = e.data;
//       if (!d || typeof d !== "object") return;

//       switch (d.type) {
//         case "IFRAME_READY":
//           sendTheme();
//           requestHeight();
//           break;

//         // اسم الرسالة المراد إرسالها من المايكرو-أب مع الارتفاع الحالي
//         // { type: "MICROAPP_HEIGHT", app: "<same app>", height: number }
//         case "MICROAPP_HEIGHT":
//         case "IFRAME_CONTENT_SIZE": {
//           if (d.app && d.app !== app) return;
//           const h = Number(d.height) || 0;
//           if (h > 0) setContentHeight(Math.ceil(h));
//           break;
//         }

//         // لو المودال اتفتح داخل المايكرو-أب نمنع سكرول المين أب ونوسّط الإطار
//         case "IFRAME_MODAL_TOGGLE": {
//           const isOpen = !!d.open;
//           document.documentElement.style.overflow = isOpen ? "hidden" : "";
//           document.body.style.overflow = isOpen ? "hidden" : "";
//           if (isOpen && iframeRef.current) {
//             iframeRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
//           }
//           break;
//         }
//       }
//     };

//     window.addEventListener("message", onMsg);

//     return () => {
//       iframe?.removeEventListener("load", onLoad);
//       mo.disconnect();
//       window.removeEventListener("message", onMsg);
//     };
//   }, [app]);

//   // ارتفاع نهائي للـ iframe:
//   // - لو وصّلنا ارتفاع فعلي من المايكرو-أب: استخدمه
//   // - وإلا استخدم 100vh كـ Fallback عشان يملا الشاشة من أول مرة
//   const iframeHeight = contentHeight && contentHeight > 0 ? contentHeight : vh;

//   return (
//     <div
//       className="w-full"
//       style={{
//         // خلي الحاوية تملا شاشة العرض كـ حد أدنى (بدون سكرول داخلي)
//         minHeight: "100vh",
//       }}
//     >
//       <iframe
//         ref={iframeRef}
//         title={`${app} micro-app`}
//         src={src}
//         className="w-full border-0 block"
//         style={{
//           display: "block",
//           width: "100%",
//           height: `${iframeHeight}px`,
//           overflow: "hidden",
//         }}
//         // أذونات اختيارية
//         allow="clipboard-read; clipboard-write"
//       />
//     </div>
//   );
// }

"use client";

import * as React from "react";

type Props = {
  app: string;   // لازم يطابق appId داخل IframeHeightBridge في المايكرو-أب
  src: string;
  className?: string;
};

export default function IframeHost({ app, src, className }: Props) {
  const iframeRef = React.useRef<HTMLIFrameElement | null>(null);
  const [mounted, setMounted] = React.useState(false);
  const [height, setHeight] = React.useState<number | null>(null);

  // نخلي الـSSR يطلع placeholder بس، والـiframe يظهر بعد الـmount
  React.useEffect(() => setMounted(true), []);

  const sendTheme = React.useCallback(() => {
    const html = document.documentElement;
    const theme = html.classList.contains("dark") ? "dark" : "light";
    const dir = html.getAttribute("dir") ?? "ltr";
    const brand = html.getAttribute("data-brand") ?? "violet";
    iframeRef.current?.contentWindow?.postMessage(
      { type: "HOST_THEME_SYNC", theme, dir, brand },
      "*"
    );
  }, []);

  React.useEffect(() => {
    if (!mounted) return;
    const iframe = iframeRef.current;

    const onLoad = () => {
      sendTheme();
      // اطلب الارتفاع مرتين (فورًا وبعد 60ms) لتثبيت القياس بعد أي تغييرات أولية
      iframe?.contentWindow?.postMessage({ type: "HOST_REQUEST_HEIGHT" }, "*");
      setTimeout(
        () => iframe?.contentWindow?.postMessage({ type: "HOST_REQUEST_HEIGHT" }, "*"),
        60
      );
    };

    iframe?.addEventListener("load", onLoad);

    const mo = new MutationObserver(sendTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "dir", "data-brand"],
    });

    const onMsg = (e: MessageEvent) => {
      const d = e.data;
      if (!d || typeof d !== "object") return;

      if (d.type === "MICROAPP_HEIGHT" && d.app === app) {
        const h = Number(d.height) || 0;
        if (h > 0) setHeight(Math.ceil(h));
      }

      if (d.type === "IFRAME_READY") {
        sendTheme();
        iframeRef.current?.contentWindow?.postMessage(
          { type: "HOST_REQUEST_HEIGHT" },
          "*"
        );
      }

      // قفل سكرول الهوست وقت المودال الداخلي
      if (d.type === "IFRAME_MODAL_TOGGLE") {
        const isOpen = !!d.open;
        document.documentElement.style.overflow = isOpen ? "hidden" : "";
        document.body.style.overflow = isOpen ? "hidden" : "";
        if (isOpen && iframeRef.current) {
          iframeRef.current.scrollIntoView({ block: "center" });
        }
      }
    };

    window.addEventListener("message", onMsg);

    // طلب احتياطي لو فات onLoad
    iframe?.contentWindow?.postMessage({ type: "HOST_REQUEST_HEIGHT" }, "*");

    return () => {
      iframe?.removeEventListener("load", onLoad);
      mo.disconnect();
      window.removeEventListener("message", onMsg);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [mounted, app, sendTheme]);

  // 🔒 SSR: Placeholder ثابت يضمن عدم أي اختلاف في الستايل
  if (!mounted) {
    return <div className={className ?? ""} style={{ width: "100%", minHeight: "100vh" }} />;
  }

  return (
    <div className={className} style={{ width: "100%" }}>
      <iframe
        ref={iframeRef}
        title={`${app} micro-app`}
        src={src}
        className="block w-full border-0 overflow-hidden"
        // 👇 على العميل فقط نضبط الارتفاع
        style={height != null ? { height: `${height}px` } : { minHeight: "100vh" }}
        suppressHydrationWarning
        allow="clipboard-read; clipboard-write"
      />
    </div>
  );
}
