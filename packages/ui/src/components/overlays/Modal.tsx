// "use client";
// import * as React from "react";
// import { createPortal } from "react-dom";

// export type ModalProps = {
//   open: boolean;
//   onClose: () => void;
//   title?: React.ReactNode;
//   description?: React.ReactNode;
//   children?: React.ReactNode;
//   footer?: React.ReactNode;
//   size?: "sm" | "md" | "lg";
//   dismissable?: boolean; // click outside / Esc
//   className?: string;
// };

// function cn(...xs: (string | false | null | undefined)[]) {
//   return xs.filter(Boolean).join(" ");
// }
// export function Modal({
//   open,
//   onClose,
//   title,
//   description,
//   children,
//   footer,
//   size = "md",
//   dismissable = true,
//   className,
// }: ModalProps) {
//   const [mounted, setMounted] = React.useState(false);
//   const ref = React.useRef<HTMLDivElement | null>(null);

//   React.useEffect(() => {
//     setMounted(true);
//     return () => setMounted(false);
//   }, []);

//   React.useEffect(() => {
//     function onKey(e: KeyboardEvent) {
//       if (dismissable && e.key === "Escape") onClose();
//     }
//     if (open) document.addEventListener("keydown", onKey);
//     return () => document.removeEventListener("keydown", onKey);
//   }, [open, onClose, dismissable]);

//   if (!mounted) return null;
//   if (!open) return null;

//   const widths = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl" }[size];

//   return createPortal(
//     <div className="fixed inset-0 z-50">
//       {/* overlay */}
//       <div
//         className="absolute inset-0 bg-black/50 backdrop-blur-sm supports-[backdrop-filter]:bg-black/40"
//         onClick={() => dismissable && onClose()}
//       />

//       {/* dialog */}
//       <div className="absolute inset-0 grid place-items-center p-4">
//         <div
//           role="dialog"
//           aria-modal="true"
//           className={cn(
//             "w-full rounded-2xl border bg-popover text-popover-foreground shadow-2xl",
//             "supports-[backdrop-filter]:bg-popover/80",
//             widths,
//             className
//           )}
//           ref={ref}
//         >
//           {(title || description) && (
//             <div className="p-4 sm:p-5 border-b">
//               {title && <h3 className="text-lg font-semibold">{title}</h3>}
//               {description && (
//                 <p className="text-sm text-muted-foreground mt-1">
//                   {description}
//                 </p>
//               )}
//             </div>
//           )}
//           <div className="p-4 sm:p-5">{children}</div>
//           {footer && (
//             <div className="p-4 sm:p-5 border-t flex items-center justify-end gap-2">
//               {footer}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>,
//     document.body
//   );
// }

"use client";
import * as React from "react";
import { createPortal } from "react-dom";

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  dismissable?: boolean; // click outside / Esc
  className?: string;
};

function cn(...xs: (string | false | null | undefined)[]) {
  return xs.filter(Boolean).join(" ");
}

/* NEW: ابعت إشعار للهوست (الـ Main App) */
const postToHost = (payload: any) => {
  try {
    window.parent?.postMessage(payload, "*");
  } catch {}
};

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = "md",
  dismissable = true,
  className,
}: ModalProps) {
  const [mounted, setMounted] = React.useState(false);
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (dismissable && e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, dismissable]);

  /* NEW: بلّغ الهوست كل ما حالة المودال تتغير (وأيضًا عند الـ unmount) */
  React.useEffect(() => {
    postToHost({ type: "IFRAME_MODAL_TOGGLE", open });
    return () => postToHost({ type: "IFRAME_MODAL_TOGGLE", open: false });
  }, [open]);

  if (!mounted) return null;
  if (!open) return null;

  const widths = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl" }[size];

  return createPortal(
    <div className="fixed inset-0 z-50" data-portal-root="modal">
      {/* overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm supports-[backdrop-filter]:bg-black/40"
        onClick={() => dismissable && onClose()}
        aria-hidden="true"
      />

      {/* dialog */}
      <div className="absolute inset-0 grid place-items-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          className={cn(
            "w-full rounded-2xl border bg-popover text-popover-foreground shadow-2xl",
            "supports-[backdrop-filter]:bg-popover/80",
            widths,
            className
          )}
          ref={ref}
        >
          {(title || description) && (
            <div className="p-4 sm:p-5 border-b">
              {title && <h3 className="text-lg font-semibold">{title}</h3>}
              {description && (
                <p className="text-sm text-muted-foreground mt-1">
                  {description}
                </p>
              )}
            </div>
          )}
          <div className="p-4 sm:p-5">{children}</div>
          {footer && (
            <div className="p-4 sm:p-5 border-t flex items-center justify-end gap-2">
              {footer}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
