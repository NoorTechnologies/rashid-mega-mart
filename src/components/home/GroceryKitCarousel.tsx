"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Package } from "lucide-react";
import { groceryKits } from "@/data/kits";

const presentation = [
  { tag: "SMART SAVINGS", accent: "bg-[#F2E9D9]" },
  { tag: "FAMILY PICK", accent: "bg-[#EAEDE1]" },
  { tag: "ESSENTIAL KIT", accent: "bg-[#E6EFEA]" },
  { tag: "BEST VALUE", accent: "bg-[#F1E2D9]" },
  { tag: "SPECIAL KIT", accent: "bg-[#EAE5F0]" },
  { tag: "MONTHLY BAG", accent: "bg-[#E7ECF2]" },
  { tag: "BULLET SACK", accent: "bg-[#F3EAE4]" },
  { tag: "GRAND PROVISION", accent: "bg-[#EDE6EE]" },
];

const kits = groceryKits.map((kit, index) => {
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

  return (
    <section
      id="grocery-kits"
      className="overflow-hidden bg-[#F5F0E6] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4 sm:mb-9">
          <div>
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#168447]">
              RASHID MEGA MART · OUR COLLECTION
            </p>
            <h2 className="text-3xl font-extrabold tracking-[-0.055em] text-[#202124] sm:text-5xl">
              Grocery{" "}
              <span className="font-medium italic text-[#800020]">kits.</span>
            </h2>
            <p className="mt-2 max-w-md text-xs leading-6 text-[#686868] sm:text-sm">
              Everyday essentials, thoughtfully packed for your home.
            </p>
          </div>

          <div className="hidden shrink-0 gap-2 sm:flex">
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
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {kits.map((kit) => (
            <article
              key={kit.id}
              data-kit-card
              className="w-[86%] min-w-0 shrink-0 snap-start overflow-hidden rounded-[20px] border border-[#E7DFD1] bg-[#FFFEFB] shadow-[0_5px_20px_rgba(50,35,15,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(50,35,15,0.09)] sm:w-[48%] xl:w-[calc(33.333%-11px)]"
            >
              <div className={`relative flex h-40 items-center justify-center overflow-hidden sm:h-48 ${kit.accent}`}>
                <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-2 text-[9px] font-extrabold tracking-[0.14em] text-[#800020]">
                  {kit.tag}
                </span>
                <span className="absolute right-4 top-4 text-5xl font-black tracking-[-0.08em] text-[#202124]/[0.07]">
                  {kit.number}
                </span>
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-white/80 shadow-[0_12px_30px_rgba(30,30,20,0.08)] sm:h-32 sm:w-32">
                  <Image
                    src="/images/Rashid%20Mega%20Mart%20Grocery%20Bag.png"
                    alt="Rashid Mega Mart grocery kit bag"
                    width={120}
                    height={120}
                    className="h-24 w-24 object-contain sm:h-28 sm:w-28"
                  />
                </div>
              </div>

              <div className="p-4 sm:p-5">
                <p className="text-[9px] font-extrabold tracking-[0.18em] text-[#168447]">
                  GROCERY KIT {kit.number}
                </p>
                <div className="mt-2 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-lg font-extrabold leading-tight tracking-[-0.04em] text-[#202124] sm:text-xl">
                      {kit.name}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-[#777]">
                      {kit.description}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[9px] font-semibold uppercase tracking-wider text-[#999]">
                      Price
                    </p>
                    <p className="mt-1 text-xl font-black tracking-[-0.05em] text-[#800020] sm:text-2xl">
                      ₹{kit.price.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="my-4 flex items-center gap-2 border-t border-[#EEE8DE] pt-3 text-[11px] font-semibold text-[#686868]">
                  <Package size={15} className="text-[#168447]" />
                  {kit.items.length} Essential Items
                </div>

                <Link
                  href={`/kits/${kit.slug}`}
                  className="flex items-center justify-between rounded-xl bg-[#202124] px-4 py-3.5 text-xs font-bold text-white transition hover:bg-[#800020]"
                >
                  Explore this kit
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between sm:hidden">
          <p className="text-[10px] font-semibold text-[#888]">SWIPE TO EXPLORE</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous grocery kits"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD3C4] bg-white text-[#202124]"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next grocery kits"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#168447] text-white"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

