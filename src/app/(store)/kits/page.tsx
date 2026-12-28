import KitQuickAddButton from "@/components/kits/KitQuickAddButton";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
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
  .map((kit, index) => ({
    ...kit,
    number: String(index + 1).padStart(2, "0"),
    ...presentation[index % presentation.length],
  }));

export default function KitsPage() {
  return (
    <main className="min-h-screen scroll-smooth bg-[#FAF7EF] text-[#202124]">
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-6 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8">
        <div className="grid items-center gap-4 md:grid-cols-[1fr_auto] md:gap-6">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#168447]">
              RASHID MEGA MART · REWA
            </p>
            <h1 className="max-w-2xl text-[2.65rem] font-extrabold leading-[1.02] tracking-[-0.065em] sm:text-6xl">
              Everyday groceries,
              <br />
              <span className="font-medium italic text-[#800020]">
                made simpler.
              </span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-[#686868]">
              Household essentials, thoughtfully brought together in
              convenient grocery kits.
            </p>
            <Link
              href="#our-kits"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#2A2318]/45 bg-gradient-to-b from-[#FBF1C6] via-[#F2DB82] to-[#E6C65B] px-5 py-3 text-xs font-extrabold text-[#161616] shadow-[0_1px_0_rgba(255,255,255,0.65)_inset,0_2px_0_rgba(42,35,24,0.55),0_8px_18px_-6px_rgba(42,35,24,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:from-[#FDF5D4] hover:via-[#F5E194] hover:to-[#EBC963] active:translate-y-[1.5px] active:scale-[0.99] active:shadow-[0_1px_0_rgba(255,255,255,0.35)_inset,0_1px_0_rgba(42,35,24,0.5),0_4px_10px_-2px_rgba(42,35,24,0.18)] motion-reduce:transition-none"
            >
              Explore our kits
              <ArrowDown size={15} />
            </Link>
          </div>

          <div className="hidden items-center gap-3 rounded-xl border border-[#E8E1D5] bg-white/60 px-4 py-3 md:flex">
            <ShieldCheck size={20} className="text-[#168447]" />
            <div>
              <p className="text-xs font-bold">Your local grocery store</p>
              <p className="mt-0.5 text-[10px] text-[#777]">Serving Rewa</p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="our-kits"
        className="border-t border-[#161616]/18 bg-[#F5F0E6] py-6 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-end justify-between gap-3">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#168447]">
                OUR COLLECTION
              </p>
              <h2 className="text-3xl font-extrabold tracking-[-0.055em] sm:text-4xl">
                Grocery <span className="font-medium italic text-[#800020]">kits.</span>
              </h2>
            </div>
            <p className="hidden text-xs text-[#777] sm:block">
              Sorted from lowest to highest bundle price.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {kits.map((kit) => {
              const hasOffer = typeof kit.mrp === "number" && kit.mrp > kit.price;
              const saveAmt = hasOffer
                ? (kit.savings ?? (kit.mrp as number) - kit.price)
                : 0;
              const previewItems = kit.items.slice(0, 3).map((i) => i.name).join(" · ");

              return (
                <article
                  key={kit.id}
                  className="group flex flex-col overflow-hidden rounded-[24px] border border-[#161616]/18 bg-[#FFFEFB] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_10px_20px_-6px_rgba(22,22,22,0.14),0_4px_0_rgba(22,22,22,0.08)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#2A2318]/70/55 hover:shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_24px_44px_-10px_rgba(22,22,22,0.24),0_6px_0_rgba(22,22,22,0.14)] active:scale-[0.99] motion-reduce:transition-none"
                >
                  <div
                    className={`relative flex h-32 items-center justify-center overflow-hidden bg-gradient-to-br ${kit.accent} sm:h-36`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full motion-reduce:hidden"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#FFFEFB]/95 px-3 py-1.5 text-[9px] font-extrabold tracking-[0.14em] text-[#800020] shadow-xs">
                      {hasOffer ? `SAVE ₹${saveAmt.toLocaleString("en-IN")}` : kit.tag}
                    </span>
                    <div className="flex h-22 w-22 items-center justify-center rounded-full bg-[#FFFEFB]/92 ring-1 ring-black/5 shadow-[0_10px_24px_rgba(30,30,20,0.08)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-105 sm:h-24 sm:w-24 motion-reduce:transition-none">
                      <Image
                        src="/images/Rashid%20Mega%20Mart%20Grocery%20Bag.png"
                        alt="Rashid Mega Mart grocery kit bag"
                        width={110}
                        height={110}
                        className="h-16 w-16 object-contain drop-shadow-[0_10px_14px_rgba(22,22,22,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-105 sm:h-20 sm:w-20"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="mb-1 text-[9px] font-extrabold tracking-[0.16em] text-[#168447]">
                          GROCERY KIT {kit.number} · {kit.items.length} ITEMS
                        </p>
                        <h3 className="text-lg font-extrabold tracking-[-0.04em] sm:text-xl">
                          {kit.name}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-[#686868]">
                          {kit.description}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-[9px] font-semibold uppercase tracking-wider text-[#888]">
                          Price
                        </p>
                        {hasOffer && (
                          <p className="mt-0.5 text-xs text-[#888] line-through">
                            ₹{(kit.mrp as number).toLocaleString("en-IN")}
                          </p>
                        )}
                        <p className="text-xl font-extrabold tracking-[-0.05em] text-[#800020] sm:text-2xl">
                          ₹{kit.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 truncate rounded-xl bg-[#FAF7EF] px-3 py-2 text-[11px] font-medium text-[#55504A]">
                      {previewItems}
                    </p>

                    <div className="mt-auto pt-4">
                      <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
  <KitQuickAddButton kitId={kit.id} />
  <Link
                        href={`/kits/${kit.slug}`}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#2A2318]/45 bg-gradient-to-b from-[#FBF1C6] via-[#F2DB82] to-[#E6C65B] px-4 py-3 text-xs font-extrabold tracking-[-0.01em] text-[#161616] shadow-[0_1px_0_rgba(255,255,255,0.65)_inset,0_2px_0_rgba(42,35,24,0.55),0_8px_18px_-6px_rgba(42,35,24,0.22)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:from-[#FDF5D4] hover:via-[#F5E194] hover:to-[#EBC963] hover:border-[#2A2318]/70 hover:shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_3px_0_rgba(42,35,24,0.65),0_12px_22px_-6px_rgba(42,35,24,0.28)] active:translate-y-[1.5px] active:scale-[0.99] active:shadow-[0_1px_0_rgba(255,255,255,0.35)_inset,0_1px_0_rgba(42,35,24,0.5),0_4px_10px_-2px_rgba(42,35,24,0.18)] motion-reduce:transition-none"
                      >
                        View Kit
                        <ArrowUpRight
                          size={15}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
</div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
