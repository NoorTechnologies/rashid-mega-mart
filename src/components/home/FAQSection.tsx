"use client";

import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Plus } from "lucide-react";

const faqs = [
  ["How can I place an order?", "Pick a kit and checkout directly, or order via WhatsApp."],
  ["Is home delivery free?", "Yes, free up to 5 KM, subject to slot confirmation."],
  ["Which payment methods do you accept?", "Cash on Delivery and UPI at your doorstep."],
  ["What comes inside a grocery kit?", "Everyday staples. Full weight breakdown is on each kit page."],
  ["Which locations do you deliver to?", "Across Rewa. Share your pin on WhatsApp to confirm."],
  ["Is my order confirmed immediately?", "Our team verifies every order before dispatch."],
];

// Burgundy, yellow, green, cream. The order repeats down the stack.
const themes = [
  { card: "#800020", text: "#FAF7EF", accent: "#F7C928", on: "#202124" },
  { card: "#F7C928", text: "#202124", accent: "#800020", on: "#FAF7EF" },
  { card: "#168447", text: "#FFFFFF", accent: "#FAF7EF", on: "#106B38" },
  { card: "#FFFDF6", text: "#800020", accent: "#168447", on: "#FFFFFF" },
];

const motion = `
.faq-stack { --spring: cubic-bezier(.34,1.45,.5,1); }
.faq-item { margin-top: -14px; transition: margin .6s var(--spring), transform .6s var(--spring); }
.faq-item:first-child { margin-top: 0; }
.faq-item.is-open { margin-top: 6px; margin-bottom: 16px; transform: scale(1.012); }
.faq-item.is-open:first-child { margin-top: 0; }
.faq-card:active { transform: scale(.98); }
.faq-card { transition: transform .25s ease-out; }
.faq-fold { display: grid; grid-template-rows: 0fr; visibility: hidden;
  transition: grid-template-rows .55s cubic-bezier(.22,1,.36,1), visibility .55s; }
.is-open .faq-fold { grid-template-rows: 1fr; visibility: visible; }
.faq-word { display: inline-block; opacity: 0; transform: translateY(14px) rotate(4deg);
  transition: opacity .25s, transform .25s; }
.is-open .faq-word { opacity: 1; transform: none; transition: opacity .4s var(--d), transform .6s var(--spring) var(--d); }
.faq-mark { transform: translateY(30px) rotate(-40deg) scale(.4); opacity: 0; transition: transform .7s var(--spring), opacity .4s; }
.is-open .faq-mark { transform: rotate(12deg); opacity: .14; }
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .faq-enter { animation: faqIn linear both; animation-timeline: view(); animation-range: entry 0% entry 100%; }
  }
}
@keyframes faqIn { from { transform: perspective(800px) translateY(40px) rotateX(-28deg) scale(.9); } }
@media (prefers-reduced-motion: reduce) {
  .faq-item, .faq-card, .faq-fold, .faq-word, .faq-mark { transition: none !important; }
}
`;

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      aria-labelledby="faq-heading"
      className="overflow-hidden bg-[#FAF7EF] px-4 py-6 text-[#202124] sm:py-8"
    >
      <style>{motion}</style>
      <div className="mx-auto max-w-xl">
        <h2
          id="faq-heading"
          className="text-[clamp(2.5rem,12vw,4rem)] font-black leading-[0.9] tracking-[-0.055em]"
        >
          <span className="text-[#800020]">Ask.</span>{" "}
          <span className="text-[#168447]">Tap.</span>
          <span className="block">
            Done<span className="text-[#F7C928]">.</span>
          </span>
        </h2>

        <ul className="faq-stack mt-4">
          {faqs.map(([question, answer], index) => {
            const isOpen = open === index;
            const theme = themes[index % themes.length];

            return (
              <li
                key={question}
                className={`faq-item relative ${isOpen ? "is-open" : ""}`}
                style={{ zIndex: index + 1 }}
              >
                <div className="faq-enter">
                  <div
                    className="faq-card relative overflow-hidden rounded-[24px] border border-[#800020]/10 shadow-[0_-8px_20px_-10px_rgba(32,33,36,0.35)]"
                    style={{ background: theme.card, color: theme.text }}
                  >
                    <span
                      aria-hidden="true"
                      className="faq-mark pointer-events-none absolute -bottom-10 -right-2 text-[10rem] font-black leading-none"
                    >
                      ?
                    </span>
                    <h3>
                      <button
                        type="button"
                        id={`faq-button-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="flex min-h-[68px] w-full items-center gap-3 px-4 pb-3 text-left outline-none focus-visible:underline sm:px-5"
                      >
                        <span className="flex-1 pt-3 text-[15px] font-extrabold leading-snug tracking-[-0.01em] sm:text-base">
                          {question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`mt-3 grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform duration-500 ${
                            isOpen ? "rotate-[135deg]" : ""
                          }`}
                          style={{ background: theme.accent, color: theme.on }}
                        >
                          <Plus size={18} strokeWidth={2.75} />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                      className="faq-fold"
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="relative px-4 pb-6 text-xl font-black leading-[1.16] tracking-[-0.025em] sm:px-5 sm:text-[22px]">
                          {answer.split(" ").map((word, i) => (
                            <span key={i}>
                              <span
                                className="faq-word"
                                style={{ "--d": `${0.1 + i * 0.035}s` } as CSSProperties}
                              >
                                {word}
                              </span>{" "}
                            </span>
                          ))}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <a
          href="https://wa.me/918962531603"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#202124] text-sm font-bold text-[#FAF7EF] transition-transform active:scale-95"
        >
          Ask us on WhatsApp
          <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}