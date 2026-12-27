"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Copy, ArrowUpRight } from "lucide-react";
import { useReferralShare } from "./useReferralShare";

gsap.registerPlugin(ScrollTrigger);

export default function ReferAndEarnCard({
  referralCode = "RASHID50",
}: {
  referralCode?: string;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const { copied, copyCode, shareCode } = useReferralShare(referralCode);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-poster-reveal]", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: root,
          start: "top 86%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-labelledby="padosi-poster-heading"
      className="mx-auto w-full max-w-xl px-4 py-10 text-[#202124] sm:px-6 sm:py-16"
    >
      <div className="overflow-hidden rounded-3xl border border-[#202124]/15 bg-[#FAF7EF] shadow-[0_18px_42px_rgba(32,33,36,0.1)]">
        <div className="relative aspect-[4/5] w-full bg-[#FAF7EF]">
          <Image
            src="/images/referral-padosi-parchi.png"
            alt="Tell your neighbours too - Rashid Mega Mart referral poster"
            fill
            sizes="(max-width: 640px) 100vw, 576px"
            className="object-cover"
          />
        </div>

        <div
          data-poster-reveal
          className="flex flex-col gap-3 border-t border-dashed border-[#800020]/30 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
        >
          <div className="flex items-center gap-3">
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#800020]/20 bg-[#FAF7EF]">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart original logo"
                fill
                sizes="40px"
                className="object-contain p-1"
              />
            </span>
            <div>
              <h2
                id="padosi-poster-heading"
                className="text-sm font-black tracking-tight text-[#202124]"
              >
                Code: <span className="text-[#800020]">{referralCode}</span>
              </h2>
              <p className="text-[11px] text-[#686868]">
                Benefits verified by the owner on WhatsApp.
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={copyCode}
              aria-live="polite"
              className={`inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold transition sm:flex-initial ${
                copied
                  ? "bg-[#168447] text-white"
                  : "border border-[#202124]/20 bg-[#FAF7EF] text-[#202124] hover:bg-[#F7C928]/35"
              }`}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>

            <button
              type="button"
              onClick={shareCode}
              className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#168447] px-4 text-xs font-bold text-white hover:bg-[#106B38] sm:flex-initial"
            >
              <Image
                src="/Whatsapp-3d.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 object-contain"
              />
              <span>WhatsApp</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
