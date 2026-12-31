"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import gsap from "gsap";

const SESSION_KEY = "rmm_loader_unused";

function unlockScroll() {
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
}

export default function Loader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);

  const finishLoader = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;

    // Loader runs on every full page load.

    const root = rootRef.current;

    if (!root) {
      unlockScroll();
      setVisible(false);
      setDismissed(true);
      return;
    }

    gsap.killTweensOf(root);

    gsap.to(root, {
      opacity: 0,
      duration: 0.55,
      ease: "power2.inOut",
      onComplete: () => {
        unlockScroll();
        setVisible(false);
        setDismissed(true);
      },
    });
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible || dismissed || !rootRef.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set("[data-loader-logo]", { opacity: 1 });
        gsap.delayedCall(0.8, finishLoader);
        return;
      }

      const tl = gsap.timeline({
        onComplete: finishLoader,
      });

      tl.fromTo(
        "[data-loader-logo]",
        {
          opacity: 0,
          scale: 0.78,
          y: 18,
          rotate: -4,
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotate: 0,
          filter: "blur(0px)",
          duration: 1.05,
          ease: "power3.out",
        }
      )
        .to("[data-loader-logo]", {
          scale: 1.035,
          duration: 0.55,
          ease: "sine.inOut",
        })
        .to("[data-loader-logo]", {
          scale: 1,
          duration: 0.55,
          ease: "sine.inOut",
        })
        .to({}, { duration: 0.35 });
    }, rootRef);

    return () => {
      ctx.revert();
      unlockScroll();
    };
  }, [visible, dismissed, finishLoader]);

  useEffect(() => {
    if (pathname) unlockScroll();
  }, [pathname]);

  if (!visible || dismissed) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading Rashid Mega Mart"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#FAF7EF]"
    >
      <div
        data-loader-logo
        className="relative flex items-center justify-center will-change-transform"
      >
        <Image
          src="/images/logo.png"
          alt="Rashid Mega Mart"
          width={420}
          height={156}
          priority
          className="h-auto w-[230px] object-contain sm:w-[290px]"
        />
      </div>
    </div>
  );
}

