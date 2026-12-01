"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One scroll-reveal system for every page. All content is visible by default;
 * only elements still below the viewport are staged after hydration.
 */
const REVEAL_TARGETS = [
  ".section-heading",
  ".about > div:first-child",
  ".about-art",
  ".project-card",
  ".service-card",
  ".brand",
  ".process-grid li",
  ".process-art",
  ".gallery-item",
  ".contact .form-panel",
  ".contact-art",
  ".archive-card",
  ".archive-detail-image",
  ".project-single-reveal",
  ".archive-detail > p",
  ".contact-panels > *",
  ".visual-detail-copy > article",
  ".visual-feature-art",
  ".visual-process > h2",
  ".visual-process-grid > li",
  ".visual-consult",
  ".site-footer .footer-content",
  "main:not(.home-page) > h1",
  "main:not(.home-page) > p",
].join(", ");

const REVEAL_CLASS = "site-motion-reveal";
const VISIBLE_CLASS = "site-motion-visible";

export default function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let observer: IntersectionObserver | undefined;
    let targets: HTMLElement[] = [];

    // Run after route content mounts, including App Router client navigations.
    const frame = window.requestAnimationFrame(() => {
      const stagger = new Map<Element, number>();
      observer = new IntersectionObserver(
        (entries, activeObserver) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add(VISIBLE_CLASS);
            activeObserver.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
      );

      targets = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_TARGETS));
      for (const element of targets) {
        const bounds = element.getBoundingClientRect();
        if (bounds.width === 0 || bounds.height === 0) continue;

        // Never hide a heading, button or image already visible on load.
        if (bounds.top <= window.innerHeight * 0.9) continue;

        const group = element.parentElement;
        if (group) {
          const index = stagger.get(group) ?? 0;
          element.style.setProperty("--site-motion-delay", `${Math.min(index, 4) * 65}ms`);
          stagger.set(group, index + 1);
        }
        element.classList.add(REVEAL_CLASS);
        observer.observe(element);
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer?.disconnect();
      for (const element of targets) {
        element.classList.remove(REVEAL_CLASS, VISIBLE_CLASS);
        element.style.removeProperty("--site-motion-delay");
      }
    };
  }, [pathname]);

  return null;
}
