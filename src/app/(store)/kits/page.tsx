import KitQuickAddButton from "@/components/kits/KitQuickAddButton";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { groceryKits } from "@/data/kits";

const presentation = [
  { accent: "from-[#F2EADF] to-[#E7DCCB]" },
  { accent: "from-[#E9EEE5] to-[#D9E2D2]" },
  { accent: "from-[#E6EEE9] to-[#D1DED5]" },
  { accent: "from-[#F1E6DF] to-[#E7D3C6]" },
  { accent: "from-[#ECE8F0] to-[#DED7E7]" },
  { accent: "from-[#E8EDF2] to-[#D5E0EA]" },
];

const kits = [...groceryKits]
  .sort((a, b) => a.price - b.price)
  .map((kit, index) => ({
    ...kit,
    number: String(index + 1).padStart(2, "0"),
    ...presentation[index % presentation.length],
  }));

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN")}`;

export default function KitsPage() {
  return (
    <main className="min-h-screen bg-[#FAF7EF] text-[#202124]">
      <section
        id="our-kits"
        className="scroll-mt-20 bg-[#F5F0E6] py-7 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-end justify-between gap-3 sm:mb-7">
            <div>
              <p className="mb-1.5 text-[9px] font-extrabold uppercase tracking-[0.22em] text-[#168447] sm:text-[10px]">
                RASHID MEGA MART · REWA
              </p>

              <h1 className="text-[1.95rem] font-extrabold tracking-[-0.065em] sm:text-4xl">
                Grocery{" "}
                <span className="font-medium italic text-[#800020]">
                  kits.
                </span>
              </h1>

              <p className="mt-1.5 text-[11px] text-[#77716A] sm:text-xs">
                Everyday essentials. More value in every kit.
              </p>
            </div>

            <div className="hidden items-center gap-2 pb-1 sm:flex">
              <ShieldCheck
                size={17}
                strokeWidth={1.7}
                className="text-[#168447]"
              />
              <span className="text-[11px] font-semibold text-[#686868]">
                Serving Rewa
              </span>
            </div>
          </div>

          <Link
            href="/kits/create-your-kit"
            className="group mb-5 flex min-w-0 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-[#800020]/15 bg-[#800020] px-4 py-4 text-white shadow-[0_5px_18px_rgba(128,0,32,0.10)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(128,0,32,0.16)] sm:mb-7 sm:px-6 sm:py-5"
          >
            <div className="min-w-0">
              <p className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#F7C928] sm:text-[10px]">
                YOUR KIT · YOUR CHOICE
              </p>
              <h2 className="mt-1 text-lg font-extrabold tracking-tight sm:text-2xl">
                Make Your Own Kit
              </h2>
              <p className="mt-1 text-[10px] leading-5 text-white/75 sm:text-xs">
                Choose your favourite grocery essentials.
              </p>
            </div>
            <span className="flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[#F7C928] px-3 text-[10px] font-extrabold text-[#800020] transition-transform group-hover:translate-x-1 sm:h-12 sm:px-5 sm:text-xs">
              CREATE KIT
              <ArrowUpRight size={16} />
            </span>
          </Link>
          <div className="grid gap-3.5 md:grid-cols-2 md:gap-5">
            {kits.map((kit) => {
              const hasOffer =
                kit.id === "special-kit" ||
                (typeof kit.mrp === "number" && kit.mrp > kit.price);

              const discountAmount = hasOffer
                ? kit.mrp! - kit.price
                : 0;

              const discountPercent = hasOffer
                ? Math.round((discountAmount / kit.mrp!) * 100)
                : 0;

              const previewItems = kit.items
                .slice(0, 3)
                .map((item) => item.name)
                .join(" · ");

              return (
                <article
                  key={kit.id}
                  className="
                    group block
                    overflow-hidden rounded-[19px]
                    border border-[#DED8CD]
                    bg-[#FFFEFB]
                    shadow-[0_2px_8px_rgba(32,33,36,0.025)]
                    transition-[border-color,box-shadow,transform]
                    duration-300
                    hover:border-[#C9BBAA]
                    hover:shadow-[0_8px_24px_rgba(32,33,36,0.055)]
                    active:scale-[0.995]
                    motion-reduce:transition-none
                    sm:grid-cols-1 sm:rounded-[22px]
                  "
                >
                  <Link
                    href={`/kits/${kit.slug}`}
                    aria-label={`View ${kit.name} details`}
                    className="grid grid-cols-[128px_minmax(0,1fr)] sm:grid-cols-1"
                  >
                    <div
                      className={`
                        relative flex min-h-[184px] items-center justify-center
                      overflow-hidden bg-gradient-to-br ${kit.accent}
                      sm:h-[178px] sm:min-h-0
                    `}
                  >
                    {hasOffer && (
                      <span className="absolute left-2.5 top-2.5 z-10 rounded-full border border-white/75 bg-white/80 px-2.5 py-1.5 text-[8px] font-black tracking-[0.1em] text-[#800020] shadow-sm backdrop-blur-xl sm:left-4 sm:top-4 sm:px-3.5 sm:py-2 sm:text-[10px]">
                        {discountPercent}% OFF
                      </span>
                    )}

                    <Image
                      src="/hero.png"
                      alt={`${kit.name} - Rashid Mega Mart grocery bag`}
                      width={180}
                      height={180}
                      sizes="(max-width: 639px) 122px, 148px"
                      className="
                        h-[122px] w-[122px] object-contain
                        drop-shadow-[0_8px_10px_rgba(32,33,36,0.12)]
                        transition-transform duration-500 ease-out
                        group-hover:-translate-y-1
                        group-hover:scale-[1.045]
                        sm:h-[148px] sm:w-[148px]
                      "
                    />

                    <span className="absolute bottom-2.5 right-2.5 text-[8px] font-bold tracking-[0.13em] text-[#202124]/40 sm:bottom-3 sm:right-4">
                      RMM / {kit.number}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-col p-3.5 sm:p-5">
                    <p className="mb-1.5 text-[8px] font-extrabold tracking-[0.12em] text-[#168447] sm:mb-2 sm:text-[9px] sm:tracking-[0.16em]">
                      GROCERY KIT {kit.number} · {kit.items.length} ITEMS
                    </p>

                    <h2 className="text-[15px] font-extrabold leading-[1.2] tracking-[-0.05em] sm:text-xl">
                      {kit.name}
                    </h2>

                    <p className="mt-1.5 line-clamp-2 text-[10px] leading-[1.55] text-[#77716A] sm:text-xs sm:leading-5">
                      {kit.description}
                    </p>

                    <div className="mt-auto pt-3 sm:pt-4">
                      {hasOffer && (
                        <div className="mb-1.5 flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-[#168447]/15 bg-[#168447]/[0.07] px-2 py-1 text-[8px] font-extrabold tracking-wider text-[#168447]">
                            {discountPercent}% OFF
                          </span>

                          <span className="text-[9px] font-semibold text-[#168447]">
                            Save {formatPrice(discountAmount)}
                          </span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-baseline gap-2">
                        {hasOffer && (
                          <span className="text-[11px] font-medium text-[#99938A] line-through sm:text-sm">
                            {formatPrice(kit.mrp!)}
                          </span>
                        )}

                        <span className="text-[22px] font-extrabold leading-none tracking-[-0.065em] text-[#800020] sm:text-[28px]">
                          {formatPrice(kit.price)}
                        </span>
                      </div>

                      <p className="mt-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-[#969087]">
                        {hasOffer ? "Special selling price" : "Selling price"}
                      </p>
                    </div>

                    <p className="mt-3 hidden truncate border-t border-[#EEE9E0] pt-3 text-[10px] font-medium text-[#77716A] sm:block">
                      {previewItems}
                    </p>
                  </div>

                  </Link>

                  <div className="grid grid-cols-2 gap-2 border-t border-[#EEE9E0] bg-[#FFFEFB] p-2.5 sm:px-5 sm:pb-5 sm:pt-3.5">
                    <KitQuickAddButton kitId={kit.id} />

                    <Link
                      href={`/kits/${kit.slug}`}
                      className="
                        inline-flex min-h-11 items-center justify-center
                        gap-1.5 rounded-full
                        border border-[#D8D0C4]
                        bg-[#FAF7EF] px-3
                        text-[11px] font-bold tracking-[-0.015em]
                        text-[#202124]
                        transition-all duration-300
                        hover:border-[#800020]
                        hover:bg-[#800020]
                        hover:text-white
                        active:scale-[0.98]
                        sm:text-xs
                      "
                    >
                      View Kit
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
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
