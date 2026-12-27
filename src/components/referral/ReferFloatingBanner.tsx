"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Check, Copy, X, ArrowUpRight } from "lucide-react";
import { useReferralShare } from "./useReferralShare";

export default function ReferFloatingBanner({
  referralCode = "RASHID50",
}: {
  referralCode?: string;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);
  const { copied, copyCode, shareCode } = useReferralShare(referralCode);

  useEffect(() => {
    if (wasOpenRef.current && !open) {
      triggerRef.current?.focus();
    }
    wasOpenRef.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) {
        return;
      }
      setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ctx: gsap.Context | undefined;

    if (!reduced && panelRef.current) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, y: 18, scale: 0.86, rotate: -4 },
          { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.28, ease: "back.out(1.5)" }
        );
      }, panelRef);
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
      ctx?.revert();
    };
  }, [open]);

  return (
    <div
      className="fixed bottom-24 left-3 z-[75] md:bottom-5 md:left-5"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="Padosi Parchi"
          className="mb-2.5 w-[min(276px,calc(100vw-24px))] rounded-2xl border-2 border-dashed border-[#800020]/55 bg-[#FAF7EF] p-3.5 text-[#202124] shadow-[0_16px_36px_rgba(32,33,36,0.22)]"
        >
          <div className="flex items-start justify-between gap-2 border-b border-dashed border-[#202124]/15 pb-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#168447]">
                Padosi Parchi
              </p>
              <p className="mt-0.5 text-lg font-black tracking-[0.12em] text-[#800020]">
                {referralCode}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close referral slip"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#202124]/15 bg-white text-[#202124] hover:border-[#800020] hover:text-[#800020]"
            >
              <X size={13} />
            </button>
          </div>

          <p className="mt-2 text-[11px] leading-4 text-[#686868]">
            Benefits verified by the owner on WhatsApp.
          </p>

          <div className="mt-3 flex gap-1.5">
            <button
              type="button"
              onClick={copyCode}
              className={`inline-flex min-h-10 flex-1 items-center justify-center gap-1 rounded-xl px-2.5 text-xs font-bold transition-transform ${
                copied
                  ? "translate-x-1 rotate-2 bg-[#168447] text-white"
                  : "border border-[#202124]/15 bg-white text-[#202124] hover:bg-[#F7C928]/35"
              }`}
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>

            <button
              type="button"
              onClick={shareCode}
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1 rounded-xl bg-[#168447] px-2.5 text-xs font-bold text-white hover:bg-[#106B38]"
            >
              <Image
                src="/Whatsapp-3d.svg"
                alt=""
                width={15}
                height={15}
                className="h-3.5 w-3.5 object-contain"
              />
              <span>WhatsApp</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        </div>
      )}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Open referral slip"
        className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-[#F7C928] bg-[#800020] text-[#FAF7EF] shadow-[0_8px_22px_rgba(128,0,32,0.28)] transition-transform duration-150 hover:scale-105 active:scale-95"
      >
        <span className="relative h-7 w-7 overflow-hidden rounded-full bg-white p-0.5">
          <Image
            src="/images/logo.png"
            alt="Rashid Mega Mart"
            fill
            sizes="28px"
            className="object-contain"
          />
        </span>
        <span className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-[#F7C928]">
          {open ? "Close" : "Refer"}
        </span>
      </button>
    </div>
  );
}
