"use client";

import type { ReactNode } from "react";

export const SELECT_SERVICE_EVENT = "pap:select-service";

/** Jumps to the order form and pre-selects the chosen service. */
export function EnquireLink({
  service,
  className,
  children,
}: {
  service: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href="#order"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent<string>(SELECT_SERVICE_EVENT, { detail: service }));
      }}
    >
      {children}
    </a>
  );
}
