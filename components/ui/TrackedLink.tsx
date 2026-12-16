"use client";

import type { ComponentPropsWithoutRef } from "react";
import { trackEvent } from "@/lib/track";

type Props = ComponentPropsWithoutRef<"a"> & {
  event: string;
  eventParams?: Record<string, string>;
};

/** External link that records a click event before the browser follows it. */
export function TrackedLink({ event, eventParams, onClick, ...props }: Props) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      onClick={(e) => {
        trackEvent(event, eventParams);
        onClick?.(e);
      }}
    />
  );
}
