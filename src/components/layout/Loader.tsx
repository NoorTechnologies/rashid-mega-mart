"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import gsap from "gsap";
import { Check } from "lucide-react";

const SESSION_KEY = "rmm_ration_parchi_seen_v1";
const RATION_ITEMS = ["Atta", "Chawal", "Dal", "Tel"] as const;

function unlockScroll() {
  if (typeof document === "undefined") return;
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
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
    unlockScroll();

    const el = rootRef.current;
    if (!el) {
      setVisible(false);
      setDismissed(true);
      return;
    }

    gsap.killTweensOf(el);
    gsap.to(el, {
      opacity: 0,
      duration: 0.22,
      ease: "power2.out",
      onComplete: () => {
        unlockScroll();
        setVisible(false);
        setDismissed(true);
      },
    });
  }, []);

  useEffect(() => {
    unlockScroll();
    try {
      const seen = window.sessionStorage.getItem(SESSION_KEY) === "1";
      if (!seen) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
    return () => {
      unlockScroll();
    };
  }, []);

  useEffect(() => {
    unlockScroll();
  }, [pathname]);

  useEffect(() => {
    if (!visible || dismissed || !rootRef.current) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        gsap.fromTo(
          "[data-parchi-overlay]",
          { opacity: 1 },
          {
            opacity: 0,
            duration: 0.35,
            delay: 0.2,
            ease: "power1.out",
            onComplete: () => {
              finishLoader();
            },
          }
        );
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          finishLoader();
        },
      });

      tl.fromTo(
        "[data-parchi-slip]",
        { scaleY: 0.08, opacity: 0.4, transformOrigin: "top center" },
        { scaleY: 1, opacity: 1, duration: 0.36, ease: "power2.out" }
      )
        .fromTo(
          "[data-parchi-row]",
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.14,
            stagger: 0.14,
            ease: "power2.out",
          },
          "-=0.08"
        )
        .fromTo(
          "[data-parchi-tick]",
          { opacity: 0, scale: 0.6 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.1,
            stagger: 0.14,
            ease: "back.out(2)",
          },
          "<0.04"
        )
        .fromTo(
          "[data-parchi-stamp]",
          { opacity: 0, scale: 1.55, rotate: -14 },
          {
            opacity: 1,
            scale: 1,
            rotate: -6,
            duration: 0.22,
            ease: "power3.out",
          },
          "+=0.05"
        )
        .to(
          "[data-parchi-slip]",
          {
            y: 88,
            scale: 0.55,
            opacity: 0,
            duration: 0.34,
            ease: "power2.in",
          },
          "+=0.14"
        )
        .to(
          "[data-parchi-bag]",
          {
            y: -26,
            scale: 0.92,
            opacity: 0,
            duration: 0.28,
            ease: "power2.inOut",
          },
          "-=0.18"
        );
    }, rootRef);

    return () => {
      ctx.revert();
      unlockScroll();
    };
  }, [visible, dismissed, finishLoader]);

  if (!visible || dismissed) return null;

  return (
    <div
      ref={rootRef}
      data-parchi-overlay
      role="dialog"
      aria-label="Ration ki Parchi loading"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#FAF7EF] px-4 text-[#202124]"
    >
      <button
        type="button"
        onClick={finishLoader}
        className="fixed right-4 top-4 z-[95] rounded-full border border-[#202124]/20 bg-white/90 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#202124] transition hover:border-[#800020] hover:text-[#800020]"
      >
        Skip
      </button>

      <div className="flex w-full max-w-[320px] flex-col items-center gap-3">
        <div
          data-parchi-slip
          className="relative w-full rounded-xl border border-[#202124]/15 bg-[#FFFEFB] px-4 py-3.5 shadow-[0_10px_28px_rgba(32,33,36,0.08)]"
        >
          <div className="flex items-center justify-between border-b border-dashed border-[#202124]/20 pb-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#202124]">
              Ration ki Parchi
            </span>
            <span className="text-[10px] font-medium text-[#686868]">
              Rashid Mega Mart
            </span>
          </div>

          <ul className="mt-2.5 space-y-1.5">
            {RATION_ITEMS.map((item) => (
              <li
                key={item}
                data-parchi-row
                className="flex items-center justify-between text-sm font-medium text-[#202124]"
              >
                <span>{item}</span>
                <span
                  data-parchi-tick
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#168447] text-white"
                >
                  <Check size={12} strokeWidth={3} />
                </span>
              </li>
            ))}
          </ul>

          <div
            data-parchi-stamp
            className="pointer-events-none mt-3 inline-block rounded border-2 border-[#800020] px-2.5 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#800020]"
          >
            Ghar ka ration tayyar
          </div>
        </div>

        <div
          data-parchi-bag
          className="relative h-20 w-20 overflow-hidden rounded-2xl border border-[#202124]/10 bg-white/80 p-1.5"
        >
          <Image
            src="/images/Rashid Mega Mart Grocery Bag.png"
            alt="Rashid Mega Mart Grocery Bag"
            fill
            sizes="80px"
            priority
            className="object-contain p-1"
          />
        </div>
      </div>
    </div>
  );
}
