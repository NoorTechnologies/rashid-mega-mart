"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function GroceryBagScrollSection() {
  const [isRewardsFlipped, setIsRewardsFlipped] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#F4EFE4] px-5 py-10 sm:px-7 sm:py-14 md:px-10 md:py-16 lg:py-20">
      <div className="relative z-10 mx-auto w-full max-w-[440px]">
        <div className="mb-3 flex items-center justify-between px-1">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#800020]">
              Exclusive membership
            </p>
            <p className="mt-1 text-xs text-[#625D53]">
              Discover your Rashid Rewards privileges
            </p>
          </div>
          <span className="text-[10px] font-bold tracking-wider text-[#168447]">
            RMM CLUB
          </span>
        </div>

        <div style={{ perspective: "1200px" }}>
          <button
            type="button"
            onClick={() => setIsRewardsFlipped((prev) => !prev)}
            aria-label={
              isRewardsFlipped
                ? "Show front of Rashid Rewards card"
                : "Show back of Rashid Rewards card"
            }
            aria-pressed={isRewardsFlipped}
            className="group relative block aspect-[1.586/1] w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-[#800020] focus-visible:ring-offset-4"
          >
            <div
              className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
              style={{
                transform: isRewardsFlipped
                  ? "rotateY(180deg)"
                  : "rotateY(0deg)",
              }}
            >
              {/* FRONT FACE */}
              <div
                className="absolute inset-0 overflow-hidden rounded-[18px] border border-white/15 bg-black p-5 text-white shadow-[0_22px_45px_rgba(0,0,0,0.32)] sm:rounded-[22px] sm:p-7"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="pointer-events-none absolute inset-[6px] rounded-[14px] border border-white/10" />
                <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-[#800020]/25 blur-[65px]" />
                <div className="pointer-events-none absolute -bottom-24 -left-20 size-56 rounded-full bg-[#168447]/15 blur-[60px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 sm:size-14">
                        <Image
                          src="/images/logo.png"
                          alt="Rashid Mega Mart logo"
                          width={56}
                          height={56}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/60 sm:text-[10px]">
                          RASHID MEGA MART
                        </p>
                        <h3 className="mt-1 text-xl font-black tracking-[0.12em] text-white sm:text-2xl">
                          REWARDS
                        </h3>
                      </div>
                    </div>

                    <span className="rounded-full border border-[#F7C928]/40 px-2.5 py-1 text-[8px] font-bold tracking-[0.16em] text-[#F7C928] sm:text-[9px]">
                      MEMBER
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:text-[9px]">
                        Your membership
                      </p>
                      <p className="mt-1.5 text-sm font-bold tracking-[0.13em] text-white sm:text-base">
                        LOYALTY · OFFERS · REWARDS
                      </p>
                    </div>

                    <div className="flex shrink-0 gap-1">
                      <span className="h-1.5 w-7 rounded-full bg-[#800020]" />
                      <span className="h-1.5 w-7 rounded-full bg-[#F7C928]" />
                      <span className="h-1.5 w-7 rounded-full bg-[#168447]" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <span className="text-[9px] font-medium tracking-[0.16em] text-white/45">
                      RASHID MEGA MART · REWA
                    </span>
                    <span className="text-[9px] font-bold tracking-wider text-[#F7C928]">
                      TAP TO FLIP ↗
                    </span>
                  </div>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className="absolute inset-0 overflow-hidden rounded-[18px] border border-white/15 bg-black p-5 text-white shadow-[0_22px_45px_rgba(0,0,0,0.32)] sm:rounded-[22px] sm:p-7"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div className="pointer-events-none absolute inset-[6px] rounded-[14px] border border-white/10" />
                <div className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-[#800020]/20 blur-[65px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#F7C928]">
                      RASHID REWARDS
                    </p>
                    <span className="text-[9px] font-semibold tracking-widest text-white/40">
                      MEMBER ACCESS
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-black tracking-tight sm:text-2xl">
                      Your rewards.
                      <span className="block text-[#F7C928]">
                        Your privileges.
                      </span>
                    </h3>

                    <p className="mt-2 max-w-[290px] text-[10px] leading-relaxed text-white/60 sm:text-xs">
                      Use your Customer Number and owner-issued PIN to
                      access exclusive offers and membership benefits.
                    </p>
                  </div>

                  <div className="flex items-end justify-between gap-3 border-t border-white/10 pt-3">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.17em] text-white/40">
                        Access details
                      </p>
                      <p className="mt-1 text-[10px] font-bold tracking-wider text-white">
                        CUSTOMER NO. + PIN
                      </p>
                    </div>

                    <span className="text-[9px] font-bold tracking-wider text-[#F7C928]">
                      TAP TO RETURN ↗
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 px-1">
          <p className="text-[11px] font-semibold text-[#625D53]">
            Your membership. Your privileges.
          </p>

          <Link
            href="/offers"
            className="shrink-0 text-[11px] font-extrabold tracking-wider text-[#800020] transition-colors hover:text-[#168447]"
          >
            EXPLORE OFFERS ↗
          </Link>
        </div>
      </div>
    </section>
  );
}