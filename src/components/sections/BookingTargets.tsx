"use client";

import { useEffect, useRef, type AnchorHTMLAttributes } from "react";
import { withBookingParams } from "@/lib/leadSource";

/*
 * A link to the CRM booking page, told where the visit came from (lib/leadSource.ts
 * bookingParams()). The server renders the plain address; the visit's first touch is only
 * known in the browser, so it is written onto the link after mount (no hydration mismatch).
 * The framed calendar (CrmBooking) adds the same params itself.
 */
export function BookingLink({ href, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.setAttribute("href", withBookingParams(href));
  }, [href]);
  return <a ref={ref} href={href} {...rest} />;
}
