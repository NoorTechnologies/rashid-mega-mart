import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Package, ShieldCheck } from "lucide-react";

const kits = [
  {
    number: "01",
    name: "Budget Grocery Kit",
    subtitle: "Everyday essentials for your home.",
    price: "₹1,100",
    tag: "SMART SAVINGS",
    id: "budget-kit",
    accent: "bg-[#F2E9D9]",
  },
  {
    number: "02",
    name: "Family Grocery Kit",
    subtitle: "More essentials for the whole family.",
    price: "₹1,175",
    tag: "FAMILY PICK",
    id: "family-kit",
    accent: "bg-[#EAEDE1]",
  },
];

export default function KitsPage() {
  return (
    <main className="min-h-screen bg-[#FAF7EF] text-[#202124]">
      {/* Compact introduction */}
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-6 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8">
        <div className="grid items-center gap-4 md:gap-6 md:grid-cols-[1fr_auto]">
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
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#168447] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#106B38]"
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

      {/* Kits */}
      <section
        id="our-kits"
        className="border-t border-[#E9E2D5] bg-[#F5F0E6] py-6 sm:py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#168447]">
                OUR COLLECTION
              </p>
              <h2 className="text-3xl font-extrabold tracking-[-0.055em] sm:text-4xl">
                Grocery <span className="font-medium italic text-[#800020]">kits.</span>
              </h2>
            </div>
            <p className="hidden text-xs text-[#777] sm:block">
              Choose what suits your home.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {kits.map((kit) => (
              <article
                key={kit.id}
                className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-[#FFFEFB] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(40,30,15,0.07)]"
              >
                <div
                  className={`relative flex h-28 items-center justify-center sm:h-32 ${kit.accent}`}
                >
                  <span className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/75 px-3 py-1.5 text-[9px] font-bold tracking-[0.14em] text-[#686868]">
                    {kit.tag}
                  </span>

                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/90 shadow-sm sm:h-24 sm:w-24">
                    <Image
                      src="/images/logo.png"
                      alt="Rashid Mega Mart"
                      width={110}
                      height={110}
                      className="h-16 w-16 object-contain sm:h-20 sm:w-20"
                    />
                  </div>

                  <span className="absolute bottom-2 right-3 text-[8px] font-medium text-[#777]">
                    Product photo coming soon
                  </span>
                </div>

                <div className="p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="mb-1 text-[9px] font-bold tracking-[0.16em] text-[#168447]">
                        GROCERY KIT {kit.number}
                      </p>
                      <h3 className="text-lg font-extrabold tracking-[-0.04em] sm:text-xl">
                        {kit.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#777]">
                        {kit.subtitle}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-[9px] font-semibold uppercase tracking-wider text-[#888]">
                        Price
                      </p>
                      <p className="mt-1 text-xl font-extrabold tracking-[-0.05em] text-[#800020] sm:text-2xl">
                        {kit.price}
                      </p>
                    </div>
                  </div>

                  <div className="my-4 flex items-center justify-between border-t border-[#EEE8DE] pt-3">
                    <span className="flex items-center gap-2 text-[11px] font-semibold text-[#686868]">
                      <Package size={14} className="text-[#168447]" />
                      13 Essential Items
                    </span>
                    <span className="text-[9px] font-semibold tracking-wider text-[#999]">
                      RASHID MEGA MART
                    </span>
                  </div>

                  <Link
                    href={`/kits/${kit.id}`}
                    className="flex items-center justify-between rounded-xl bg-[#202124] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#800020]"
                  >
                    Explore this kit
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}


