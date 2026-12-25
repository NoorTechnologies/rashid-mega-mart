"use client";

import { useState } from "react";
import { ArrowUpRight, Plus, X } from "lucide-react";

const faqs = [
  {
    number: "01",
    question: "How can I place an order?",
    answer: "Pick a kit and checkout directly, or order via WhatsApp.",
  },
  {
    number: "02",
    question: "Is home delivery free?",
    answer: "Yes — free up to 5 KM, subject to slot confirmation.",
  },
  {
    number: "03",
    question: "Which payment methods do you accept?",
    answer: "Cash on Delivery and UPI at your doorstep.",
  },
  {
    number: "04",
    question: "What comes inside a grocery kit?",
    answer: "Everyday staples. Full weight breakdown is on each kit page.",
  },
  {
    number: "05",
    question: "Which locations do you deliver to?",
    answer: "Across Rewa. Share your pin on WhatsApp to confirm.",
  },
  {
    number: "06",
    question: "Is my order confirmed immediately?",
    answer: "Our team verifies every order before dispatch.",
  },
];

export default function FAQSection() {
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <section className="border-t border-[#800020]/10 bg-[#FAF7EF] px-4 py-7 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-4 flex items-end justify-between gap-3 border-b border-[#800020]/15 pb-3">
          <h2 className="text-xl font-bold tracking-[-0.03em] text-[#202124] sm:text-3xl">
            Common questions
          </h2>
          <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-[#6E6A63]">
            Tap to flip
          </span>
        </div>

        {/* 3D Flip Rows */}
        <div className="space-y-2.5">
          {faqs.map((faq, index) => {
            const isFlipped = flipped === index;

            return (
              <div
                key={faq.number}
                className="relative h-[98px] [perspective:1200px] sm:h-[96px]"
              >
                <button
                  type="button"
                  aria-label={`${isFlipped ? "Show question" : "Show answer"}: ${faq.question}`}
                  aria-pressed={isFlipped}
                  onClick={() => setFlipped(isFlipped ? null : index)}
                  className="group block h-full w-full rounded-xl text-left outline-none focus-visible:ring-2 focus-visible:ring-[#800020]"
                >
                  <div
                    className={`relative h-full w-full rounded-xl [transform-style:preserve-3d] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isFlipped ? "[transform:rotateX(180deg)]" : ""
                    }`}
                  >
                    {/* Front */}
                    <div className="absolute inset-0 flex items-center justify-between gap-3 rounded-xl border border-[#800020]/12 bg-[#FFFDF9] px-3.5 py-3 shadow-[0_8px_20px_-18px_rgba(128,0,32,0.45)] transition-colors group-hover:border-[#800020]/30 [backface-visibility:hidden] sm:px-5">
                      <div className="flex min-w-0 items-center gap-3 sm:gap-5">
                        <span className="shrink-0 font-mono text-xs font-semibold text-[#800020]">
                          {faq.number}
                        </span>
                        <h3 className="line-clamp-2 text-[14.5px] font-semibold leading-snug tracking-[-0.015em] text-[#202124] sm:text-[17px]">
                          {faq.question}
                        </h3>
                      </div>
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-[#800020]/15 bg-[#FAF7EF] text-[#800020] transition-colors group-hover:bg-[#800020] group-hover:text-[#F7C928]">
                        <Plus size={14} />
                      </span>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 flex items-center justify-between gap-3 rounded-xl border border-[#F7C928]/35 bg-[#800020] px-3.5 py-3 text-[#FAF7EF] shadow-[0_14px_28px_-16px_rgba(128,0,32,0.65)] [transform:rotateX(180deg)] [backface-visibility:hidden] sm:px-5">
                      <div className="flex min-w-0 items-center gap-3 sm:gap-5">
                        <span className="shrink-0 font-mono text-xs font-semibold text-[#F7C928]">
                          {faq.number}
                        </span>
                        <p className="line-clamp-2 text-[13.5px] font-medium leading-snug text-[#FAF7EF] sm:text-[15px]">
                          {faq.answer}
                        </p>
                      </div>
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-white/15 text-[#F7C928]">
                        <X size={14} />
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer Strip */}
        <div className="mt-5 flex items-center justify-between gap-3 text-xs sm:text-sm">
          <span className="text-[#6E6A63]">Need something specific?</span>
          <a
            href="https://wa.me/918962531603"
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b border-[#800020] pb-0.5 font-semibold text-[#800020] transition-colors hover:border-[#202124] hover:text-[#202124]"
          >
            WhatsApp desk
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}