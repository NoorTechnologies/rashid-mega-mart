"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Star, Quote, Pause, Play } from "lucide-react";

const reviews = [
  {
    name: "Ankit Tiwari",
    location: "Civil Lines, Rewa",
    timeAgo: "2 weeks ago",
    rating: 5,
    text: "Monthly family kit exact time par mil gayi. Rice, dal aur oil sab fresh aur neatly packed tha.",
    initials: "AT",
  },
  {
    name: "Farhana Siddiqui",
    location: "Padra, Rewa",
    timeAgo: "1 month ago",
    rating: 5,
    text: "UPI on delivery super convenient hai. Budget kit se ghar ka kaam kaafi aasan ho gaya.",
    initials: "FS",
  },
  {
    name: "Sandeep Mishra",
    location: "University Road, Rewa",
    timeAgo: "3 weeks ago",
    rating: 5,
    text: "Free 5 KM delivery sach mein fast thi aur WhatsApp support bhi turant respond karta hai.",
    initials: "SM",
  },
  {
    name: "Pooja Sahu",
    location: "Nehru Nagar, Rewa",
    timeAgo: "5 days ago",
    rating: 5,
    text: "Quality aur quantity dono mein koi compromise nahi. Ab har mahine yahin se kit lete hain.",
    initials: "PS",
  },
];

function GoogleMark({ size = "sm" }: { size?: "sm" | "md" }) {
  const cls =
    size === "md"
      ? "text-[20px] font-extrabold tracking-[-1.6px]"
      : "text-[14px] font-extrabold tracking-[-1.1px]";
  return (
    <span className={`inline-flex leading-none ${cls}`}>
      <span className="text-[#4285F4]">G</span>
      <span className="text-[#EA4335]">o</span>
      <span className="text-[#FBBC05]">o</span>
      <span className="text-[#4285F4]">g</span>
      <span className="text-[#34A853]">l</span>
      <span className="text-[#EA4335]">e</span>
    </span>
  );
}

export default function GoogleReviewsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = (index: number) => {
    const total = reviews.length;
    setActive(((index % total) + total) % total);
  };

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % reviews.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [paused]);

  const current = reviews[active];
  const nextReview = reviews[(active + 1) % reviews.length];

  return (
    <section
      aria-label="Customer Google Reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative overflow-hidden bg-[#FAF7EF] py-7 sm:py-14 lg:py-18"
    >
      <div className="pointer-events-none absolute -left-24 top-10 h-60 w-60 rounded-full bg-[#800020]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-6 h-60 w-60 rounded-full bg-[#F7C928]/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Header */}
        <div className="mb-4 flex flex-col justify-between gap-2 sm:mb-8 md:flex-row md:items-end">
          <div>
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#800020]/15 bg-white/95 px-3 py-1.5 shadow-[0_8px_20px_-12px_rgba(128,0,32,0.35)]">
              <GoogleMark size="sm" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#800020]">
                Verified Voices
              </span>
            </div>

            <h2 className="text-[26px] font-black leading-[1.04] tracking-[-0.05em] text-[#202124] sm:text-5xl lg:text-6xl">
              Trust is built{" "}
              <span className="font-serif font-normal italic text-[#800020]">
                one order at a time.
              </span>
            </h2>
          </div>

          <p className="max-w-[300px] text-xs leading-5 text-[#686868] sm:text-sm">
            Auto-rotating customer stories from Rewa families.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid gap-3.5 sm:gap-5 lg:grid-cols-[0.78fr_1.5fr]">
          {/* Burgundy + Gold Hero Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#F7C928]/40 bg-[radial-gradient(circle_at_top_right,rgba(247,201,40,0.24),transparent_55%),linear-gradient(155deg,#9E0B2F_0%,#800020_55%,#4B0012_100%)] p-4 text-white shadow-[0_22px_44px_-20px_rgba(128,0,32,0.55)] sm:min-h-[320px] sm:rounded-[28px] sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#F7C928]/95">
                  Rashid Mega Mart
                </span>
                <span className="rounded-full border border-[#F7C928]/45 bg-[#F7C928]/15 px-2.5 py-0.5 text-[10px] font-extrabold text-[#F7C928]">
                  5.0 ★
                </span>
              </div>

              <h3 className="mt-2.5 text-xl font-black leading-tight tracking-[-0.03em] sm:mt-8 sm:text-4xl">
                Your words make us better.
              </h3>

              <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:mt-3 sm:text-sm">
                Shopped with us? Share your experience with Rewa.
              </p>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-3 sm:mt-10 sm:flex-col sm:items-start">
              <div className="hidden items-center gap-2 rounded-xl border border-white/80 bg-[#FAF7EF] px-3 py-1.5 sm:inline-flex">
                <GoogleMark size="md" />
                <span className="text-[11px] font-bold text-[#800020]">Reviews</span>
              </div>

              <a
                href="https://maps.app.goo.gl/peGoceS36ZfBqKsdA"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-br from-[#FFE47A] via-[#F7C928] to-[#D9A20B] px-4 text-xs font-black text-[#2A040E] shadow-[0_12px_24px_-10px_rgba(247,201,40,0.75)] transition hover:brightness-105 active:scale-[0.98] sm:h-12 sm:px-6 sm:text-sm"
              >
                Write a review
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Auto-Changing Review Stage */}
          <div className="flex min-w-0 flex-col justify-between">
            <div className="grid gap-3.5 sm:grid-cols-2">
              {[current, nextReview].map((review, slotIdx) => {
                const isPrimary = slotIdx === 0;
                return (
                  <article
                    key={`${review.name}-${active}-${slotIdx}`}
                    className={`flex min-h-[196px] flex-col justify-between rounded-2xl border border-[#800020]/12 bg-gradient-to-b from-white via-[#FFFDF7] to-[#FAF0C8]/50 p-4 shadow-[0_18px_36px_-24px_rgba(128,0,32,0.35)] transition-all duration-500 sm:min-h-[276px] sm:rounded-[28px] sm:p-7 ${
                      !isPrimary ? "hidden sm:flex sm:opacity-90" : "flex"
                    }`}
                  >
                    <div>
                      <div className="mb-2.5 flex items-center justify-between sm:mb-5">
                        <div className="flex items-center gap-1 text-[#F7C928]">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#800020]/70">
                          <Quote size={12} className="text-[#800020]" />
                          {review.timeAgo}
                        </span>
                      </div>

                      <p className="text-[13.5px] font-medium leading-[1.55] text-[#202124] sm:text-[16.5px] sm:leading-[1.65]">
                        “{review.text}”
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2.5 border-t border-[#800020]/10 pt-3 sm:mt-7 sm:pt-5">
                      <div className="flex size-9 items-center justify-center rounded-xl border border-[#F7C928]/50 bg-gradient-to-br from-[#9E0B2F] to-[#5E0017] text-xs font-black text-[#F7C928] sm:size-11">
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-extrabold text-[#202124] sm:text-sm">
                          {review.name}
                        </p>
                        <p className="text-[10px] text-[#7A6B6E] sm:text-xs">
                          {review.location}
                        </p>
                      </div>
                      <div className="ml-auto">
                        <GoogleMark size="sm" />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Progress Dots + Pause/Play + Arrows */}
            <div className="mt-3 flex items-center justify-between gap-2 sm:mt-5">
              <div className="flex items-center gap-1.5">
                {reviews.map((r, index) => (
                  <button
                    key={r.name}
                    type="button"
                    aria-label={`Show review by ${r.name}`}
                    onClick={() => goTo(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active === index ? "w-8 bg-[#800020]" : "w-2.5 bg-[#800020]/20"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Resume auto-rotation" : "Pause auto-rotation"}
                  className="inline-flex h-9 items-center gap-1 rounded-xl border border-[#800020]/15 bg-white px-2.5 text-[11px] font-bold text-[#800020] transition hover:bg-[#FAF0C8]/60 sm:h-11 sm:px-3"
                >
                  {paused ? <Play size={13} /> : <Pause size={13} />}
                  <span className="hidden sm:inline">{paused ? "Resume" : "Auto"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => goTo(active - 1)}
                  aria-label="Previous review"
                  className="flex size-9 items-center justify-center rounded-xl border border-[#800020]/15 bg-white text-[#800020] transition hover:bg-[#800020] hover:text-[#F7C928] sm:size-11"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(active + 1)}
                  aria-label="Next review"
                  className="flex size-9 items-center justify-center rounded-xl border border-[#800020]/15 bg-white text-[#800020] transition hover:bg-[#800020] hover:text-[#F7C928] sm:size-11"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-1 border-t border-[#800020]/12 pt-3 sm:mt-9 sm:pt-5">
          <p className="text-[11px] text-[#7A6B6E]">
            Shopping local. Supporting local. Growing together.
          </p>
          <span className="text-[10px] font-extrabold tracking-wider text-[#800020]">
            MADE FOR REWA, WITH CARE.
          </span>
        </div>
      </div>
    </section>
  );
}