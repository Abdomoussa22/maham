// "use client";
// import * as React from "react";

// type Props = {
//   app: string;        // معرّف المايكرو-أب (مثلاً "boulevard" أو "dashboard")
//   src: string;        // رابط صفحة المايكرو-أب
// };

// export default function IframeHost({ app, src }: Props) {
//   const iframeRef = React.useRef<HTMLIFrameElement | null>(null);
//   const [height, setHeight] = React.useState<number>(0);

//   // مزامنة الثيم/الاتجاه/البراند للمايكرو-أب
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

//     const onLoad = () => {
//       sendTheme();
//       // اطلب الارتفاع أول ما يجهز
//       iframeRef.current?.contentWindow?.postMessage(
//         { type: "HOST_REQUEST_HEIGHT" },
//         "*"
//       );
//     };

//     const iframe = iframeRef.current;
//     iframe?.addEventListener("load", onLoad);

//     const mo = new MutationObserver(sendTheme);
//     mo.observe(document.documentElement, {
//       attributes: true,
//       attributeFilter: ["class", "dir", "data-brand"],
//     });

//     const onMsg = (e: MessageEvent) => {
//       const d = e.data;
//       if (!d || typeof d !== "object") return;

//       // المايكرو-أب بيرسل ارتفاعه هنا
//       if (d.type === "MICROAPP_HEIGHT" && d.app === app && Number(d.height) > 0) {
//         setHeight(Math.ceil(Number(d.height)));
//       }
//       // لو المايكرو-أب بيطلب مزامنة الثيم
//       if (d.type === "IFRAME_READY") sendTheme();
//     };

//     window.addEventListener("message", onMsg);

//     return () => {
//       iframe?.removeEventListener("load", onLoad);
//       mo.disconnect();
//       window.removeEventListener("message", onMsg);
//     };
//   }, [app]);

//   return (
//     <div
//       // حاوية مرنة، الاسكرول في المين أب بس
//       className="w-full"
//       style={{
//         // خليه يتمد مع المحتوى — ومافيش اسكرول داخلي
//         height: height > 0 ? height : "auto",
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
//           height: height > 0 ? `${height}px` : "auto",
//           overflow: "hidden",
//         }}
//         allow="clipboard-read; clipboard-write"
//       />
//     </div>
//   );
// }

"use client";

import * as React from "react";

type Props = {
  app: string; // معرف المايكرو-أب (للتوثيق فقط)
  src: string; // رابط صفحة المايكرو-أب
};

export default function IframeHost({ app, src }: Props) {
  const iframeRef = React.useRef<HTMLIFrameElement | null>(null);
  const [height, setHeight] = React.useState<number>(0);

  React.useEffect(() => {
    const sendTheme = () => {
      try {
        const html = document.documentElement;
        const theme = html.classList.contains("dark") ? "dark" : "light";
        const dir = html.getAttribute("dir") ?? "ltr";
        const brand = html.getAttribute("data-brand") ?? "violet";
        iframeRef.current?.contentWindow?.postMessage(
          { type: "HOST_THEME_SYNC", theme, dir, brand },
          "*"
        );
      } catch {}
    };

    const requestHeight = () => {
      try {
        iframeRef.current?.contentWindow?.postMessage(
          { type: "HOST_REQUEST_HEIGHT" },
          "*"
        );
      } catch {}
    };

    const onLoad = () => {
      // أول ما iframe يجهز: ابعت الثيم واطلب المقاس
      sendTheme();
      requestHeight();
    };

    const iframe = iframeRef.current;
    iframe?.addEventListener("load", onLoad);

    // راقب تغيّرات <html> لمزامنة الثيم/الاتجاه/البراند تلقائيًا
    const mo = new MutationObserver(sendTheme);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "dir", "data-brand"],
    });

    // استقبل رسائل من نفس الـ iframe فقط
    const onMsg = (e: MessageEvent) => {
      const iframeWin = iframeRef.current?.contentWindow;
      if (!iframeWin || e.source !== iframeWin) return;

      const t = (e.data && (e.data as any).type) as string | undefined;
      if (!t) return;

      if (t === "IFRAME_READY") {
        // المايكرو-أب جاهز: ابعت ثيم واطلب ارتفاع
        sendTheme();
        requestHeight();
      }

      // دعم الاسمين: MICROAPP_HEIGHT أو IFRAME_CONTENT_SIZE
      if (t === "MICROAPP_HEIGHT" || t === "IFRAME_CONTENT_SIZE") {
        const h = Number((e.data as any).height) || 0;
        if (h > 0) setHeight(Math.ceil(h));
      }

      // عند فتح/إغلاق مودال داخل المايكرو-أب
      if (t === "IFRAME_MODAL_TOGGLE") {
        const isOpen = !!(e.data as any).open;

        // اقفل/افتح اسكرول الهوست
        document.documentElement.style.overflow = isOpen ? "hidden" : "";
        document.body.style.overflow = isOpen ? "hidden" : "";

        // وسط الـ iframe عشان المودال يبان فورًا
        if (isOpen && iframeRef.current) {
          iframeRef.current.scrollIntoView({ block: "center", behavior: "smooth" });
        }

        // اطلب إعادة حساب الارتفاع (ممكن المحتوى يتمدد)
        requestHeight();
      }
    };

    window.addEventListener("message", onMsg);

    // في حالات تغيّر حجم نافذة الهوست: اطلب تحديث ارتفاع
    const onResize = () => requestHeight();
    window.addEventListener("resize", onResize);

    return () => {
      iframe?.removeEventListener("load", onLoad);
      mo.disconnect();
      window.removeEventListener("message", onMsg);
      window.removeEventListener("resize", onResize);
      // تأكد ترجع الاسكرول لو كان مقفول
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [app]);

  return (
    <div className="w-full">
      <iframe
        ref={iframeRef}
        title={`${app} micro-app`}
        src={src}
        className="w-full border-0 block"
        style={{
          display: "block",
          width: "100%",
          // نخلي ارتفاع الـ iframe = ارتفاع محتواه لإلغاء الاسكرول الداخلي
          // وفي البداية ندي حد أدنى لطيف لحد ما توصل أول رسالة ارتفاع
          height: height > 0 ? `${height}px` : "50vh",
          overflow: "hidden",
        }}
        allow="clipboard-read; clipboard-write"
      />
    </div>
  );
}
