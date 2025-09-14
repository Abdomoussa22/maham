
"use client";

import * as React from "react";
import { cn } from "../../lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  dotColor?: string;
};

export default function IconButton({ className, children, dotColor, ...rest }: Props) {
  return (
    <button
      type="button"
      className={cn(
        "nav-icon relative inline-flex size-9 items-center justify-center rounded-md border bg-card/60",
        "transition active:scale-95 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
        className
      )}
      {...rest}
    >
      {children}
      {dotColor ? (
        <span className={cn("absolute right-1 top-1 size-2 rounded-full", dotColor)} />
      ) : null}
    </button>
  );
}
