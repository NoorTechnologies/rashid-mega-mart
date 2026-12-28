"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { groceryKits } from "@/data/kits";

const presentation = [
  { tag: "STARTER PICK", accent: "from-[#F4ECE0] to-[#E6D7C3]" },
  { tag: "DAILY VALUE", accent: "from-[#EBF0E6] to-[#D4E0CA]" },
  { tag: "KITCHEN CORE", accent: "from-[#E6EFEA] to-[#CBE0D5]" },
  { tag: "FAMILY FAVORITE", accent: "from-[#F3E5DC] to-[#E3C8B8]" },
  { tag: "PANTRY PLUS", accent: "from-[#ECE7F3] to-[#D5CCE4]" },
  { tag: "MONTH SACK", accent: "from-[#E7EEF5] to-[#C9DCEC]" },
];

const kits = [...groceryKits]
  .sort((a, b) => a.price - b.price)
  .map((kit, index) => {
    const style = presentation[index % presentation.length];
    return {
      ...kit,
      number: String(index + 1).padStart(2, "0"),
      tag: style.tag,
      accent: style.accent,
    };
  });

export default function GroceryKitCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [addedId, setAddedId] = useState<string | null>(null);
  const { addItem } = useCart();

  const handleQuickAdd = (kitId: string) => {
    addItem(kitId);
    setAddedId(kitId);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === kitId ? null : prev));
    }, 1800);
  };

  const pauseTemporarily = (ms = 3000) => {
    setIsPaused(true);
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => setIsPaused(false), ms);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>("[data-kit-card]"));
    if (cards.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (!bestEntry || entry.intersectionRatio > bestEntry.intersectionRatio) {
            bestEntry = entry;
          }
        }
        if (bestEntry) {
          const idx = Number((bestEntry.target as HTMLElement).dataset.index ?? 0);
          setActiveIndex(idx);
        }
      },
      {
        root: track,
        threshold: [0.55, 0.75, 0.9],
      }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;

      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 12;
      if (atEnd) {
        track.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        const card = track.querySelector<HTMLElement>("[data-kit-card]");
        const distance = card ? card.offsetWidth + 16 : track.clientWidth;
        track.scrollBy({ left: distance, behavior: "smooth" });
      }
    }, 2600);

    return () => window.clearInterval(id);
  }, [isPaused]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const move = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("[data-kit-card]");
    const distance = card ? card.offsetWidth + 16 : track.clientWidth;

    track.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    const card = track?.querySelector<HTMLElement>(`[data-index="${index}"]`);
    if (!track || !card) return;
    card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const activeKit = kits[activeIndex] ?? kits[0];

  return (
    <section
      id="grocery-kits"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => pauseTemporarily(3000)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative overflow-hidden bg-[#F5F0E6] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4 sm:mb-10">
          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#168447]">
                CURATED BUNDLES
              </p>
              <span className="rounded-full bg-[#202124]/8 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#202124]">
                {activeKit.number} / {String(kits.length).padStart(2, "0")}
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-[-0.055em] text-[#202124] sm:text-5xl">
              Grocery{" "}
              <span className="font-medium italic text-[#800020]">kits.</span>
            </h2>
            <p className="mt-1.5 max-w-lg text-xs leading-5 text-[#5E5A54] sm:text-sm">
              Swipe to focus. Lowest to highest bundle pricing.
            </p>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <Link
              href="/kits"
              className="mr-1 rounded-full border border-[#D8CEBE] bg-[#FFFEFB] px-4 py-2.5 text-xs font-bold text-[#202124] transition hover:border-[#800020] hover:text-[#800020]"
            >
              All {kits.length} Kits
            </Link>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous grocery kits"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCD3C4] bg-[#FFFEFB] text-[#202124] transition hover:border-[#168447] hover:bg-[#168447] hover:text-white"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next grocery kits"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-[#168447] text-white transition hover:bg-[#106B38]"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-[6%] pb-5 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-5 sm:px-0"
        >
          {kits.map((kit, index) => {
            const isActive = index === activeIndex;
            const hasOffer = typeof kit.mrp === "number" && kit.mrp > kit.price;
            const saveAmt = hasOffer
              ? (kit.savings ?? (kit.mrp as number) - kit.price)
              : 0;
            const previewItems = kit.items.slice(0, 3).map((i) => i.name).join(" · ");

            return (
              <article
                key={kit.id}
                data-kit-card
                data-index={index}
                className={`group flex w-[86%] min-w-0 shrink-0 snap-center flex-col overflow-hidden rounded-[26px] border bg-[#FFFEFB] transition-[transform,opacity,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:w-[48%] sm:snap-start sm:scale-100 sm:opacity-100 xl:w-[calc(33.333%-14px)] ${
                  isActive
                    ? "scale-100 border-[#800020]/30 opacity-100 shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_22px_40px_-10px_rgba(22,22,22,0.22),0_6px_0_rgba(22,22,22,0.12)]"
                    : "scale-[0.955] border-[#161616]/18 opacity-75 shadow-[0_1px_0_rgba(255,255,255,0.85)_inset,0_8px_16px_-6px_rgba(22,22,22,0.12),0_3px_0_rgba(22,22,22,0.06)]"
                }`}
              >
                <div
                  className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${kit.accent} sm:h-48`}
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 ease-out motion-reduce:hidden ${
                      isActive ? "translate-x-full" : ""
                    }`}
                  />

                  <span
                    className={`absolute left-4 top-4 rounded-full bg-[#FFFEFB]/95 px-3 py-1.5 text-[9px] font-extrabold tracking-[0.14em] text-[#800020] shadow-xs transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      isActive ? "translate-y-0 scale-100" : "translate-y-1 scale-95"
                    }`}
                  >
                    {hasOffer ? `SAVE ₹${saveAmt.toLocaleString("en-IN")}` : kit.tag}
                  </span>

                  <span className="absolute right-4 top-2.5 text-5xl font-black tracking-[-0.08em] text-[#202124]/[0.07]">
                    {kit.number}
                  </span>

                  <div
                    className={`relative flex h-28 w-28 items-center justify-center rounded-full bg-[#FFFEFB]/92 ring-1 ring-black/5 shadow-[0_14px_30px_rgba(30,30,20,0.09)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] sm:h-32 sm:w-32 ${
                      isActive ? "scale-105 -translate-y-0.5" : "scale-95"
                    }`}
                  >
                    <Image
                      src="/images/Rashid%20Mega%20Mart%20Grocery%20Bag.png"
                      alt="Rashid Mega Mart grocery kit bag"
                      width={120}
                      height={120}
                      className="h-24 w-24 object-contain drop-shadow-[0_12px_16px_rgba(22,22,22,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-105 sm:h-28 sm:w-28"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#168447]">
                    <span>KIT {kit.number}</span>
                    <span className="text-[#7A746C]">{kit.items.length} ITEMS</span>
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-lg font-extrabold leading-tight tracking-[-0.04em] text-[#202124] sm:text-xl">
                        {kit.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#686868]">
                        {kit.description}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      {hasOffer && (
                        <p className="text-xs font-medium text-[#8A847C] line-through">
                          ₹{(kit.mrp as number).toLocaleString("en-IN")}
                        </p>
                      )}
                      <p className="text-2xl font-black tracking-[-0.05em] text-[#800020]">
                        ₹{kit.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 truncate rounded-xl bg-[#FAF7EF] px-3 py-2 text-[11px] font-medium text-[#55504A]">
                    {previewItems}
                  </p>

                  <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(kit.id)}
                      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-3 py-3 text-xs font-extrabold text-white transition-all active:scale-[0.98] ${
                        addedId === kit.id
                          ? "bg-[#106B38]"
                          : "bg-[#168447] hover:bg-[#106B38]"
                      }`}
                    >
                      {addedId === kit.id ? <Check size={14} /> : <ShoppingCart size={14} />}
                      {addedId === kit.id ? "Added" : "Add to Cart"}
                    </button>
                    <Link
                      href={`/kits/${kit.slug}`}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#2A2318]/45 bg-gradient-to-b from-[#FBF1C6] via-[#F2DB82] to-[#E6C65B] px-3 py-3 text-xs font-extrabold tracking-[-0.01em] text-[#161616] shadow-[0_1px_0_rgba(255,255,255,0.65)_inset,0_2px_0_rgba(42,35,24,0.55),0_8px_18px_-6px_rgba(42,35,24,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#2A2318]/70 hover:from-[#FDF5D4] hover:via-[#F5E194] hover:to-[#EBC963] active:translate-y-[1.5px] active:scale-[0.99] motion-reduce:transition-none"
                    >
                      View Kit
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-2 flex items-center justify-center gap-1.5 sm:hidden" aria-label="Kit slide indicators">
          {kits.map((kit, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={kit.id}
                type="button"
                onClick={() => scrollToIndex(index)}
                aria-label={`Go to ${kit.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active ? "w-6 bg-[#800020]" : "w-1.5 bg-[#CFC5B5]"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
