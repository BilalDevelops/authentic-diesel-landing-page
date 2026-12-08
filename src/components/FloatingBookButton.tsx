"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { business } from "@/content/site";

/**
 * Floating "Book Now" pill (bottom-right). It's a real tel: link that dials the shop.
 *
 * - Shown as soon as the trust strip (the section under the hero) enters the viewport.
 *   The only JS is one IntersectionObserver on a zero-height sentinel at the top of that
 *   strip (#trust-sentinel). The button is visible while the sentinel is in view or has
 *   scrolled above the viewport, and hidden only when it's back below (visitor is in the hero).
 * - All visuals and animations are CSS, driven by `data-visible` (see `.fab` in globals.css).
 * - Desktop/laptop only (md and up). Below md the CSS hides it (mobile has the sticky
 *   Call/Book bar) and no observer runs; resizing across md attaches/detaches it.
 */
const DESKTOP = "(min-width: 48rem)";

export function FloatingBookButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("trust-sentinel");
    if (!sentinel || !("IntersectionObserver" in window)) return;

    const mq = window.matchMedia(DESKTOP);
    let observer: IntersectionObserver | null = null;

    const sync = () => {
      observer?.disconnect();
      observer = null;
      if (!mq.matches) {
        setVisible(false);
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => setVisible(entry.isIntersecting || entry.boundingClientRect.top < 0),
        {
          threshold: 0,
          // Bottom -15%: the strip must be clearly on screen before the button appears.
          // Top +999999px: a sentinel that has scrolled ABOVE the viewport still counts as
          // intersecting. Without it, a jump from far down straight into the hero (the Home
          // link, a fast fling) goes from "above" to "below" with no state change, so the
          // observer never fires and the button stays stuck on screen.
          rootMargin: "999999px 0px -15% 0px",
        },
      );
      observer.observe(sentinel);
    };

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      observer?.disconnect();
    };
  }, []);

  return (
    <a
      href={business.phoneHref}
      data-visible={visible ? "true" : undefined}
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? undefined : -1}
      aria-label={`Book Now – call ${business.name} at ${business.phone}`}
      className="fab"
    >
      <span className="fab-icon" aria-hidden="true">
        <Phone className="fab-phone" strokeWidth={2.25} />
      </span>
      <span className="fab-text" aria-hidden="true">
        <span className="fab-label">Book Now</span>
        <span className="fab-number">{business.phone}</span>
      </span>
    </a>
  );
}
