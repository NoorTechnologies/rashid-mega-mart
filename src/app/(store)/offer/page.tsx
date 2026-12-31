
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Gift,
  MapPin,
  Wallet,
} from "lucide-react";

import LoyaltyAccessCard from "@/components/offers/LoyaltyAccessCard";
import { groceryKits } from "@/data/kits";
const benefits = [
  {
    icon: Gift,
    title: "Exclusive offers",
    description: "Special deals for our customers.",
  },
  {
    icon: MapPin,
    title: "Free delivery",
    description: "Free delivery up to 5 KM.",
  },
  {
    icon: Wallet,
    title: "Easy payment",
    description: "Cash or UPI on delivery.",
  },
];

export default function OfferPage() {
  return (
    <main className="min-h-screen bg-[#FAF7EF] text-[#202124]">
      {/* Page heading */}
      <section className="mx-auto max-w-6xl px-4 pb-7 pt-8 sm:px-6 sm:pt-12">
        <div className="mb-2 flex items-center gap-2">
          <span className="h-[2px] w-6 bg-[#800020]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#800020]">
            Rashid Mega Mart
          </span>
        </div>

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-[-0.045em] sm:text-4xl">
              Offers & Benefits
            </h1>
            <p className="mt-2 max-w-lg text-sm leading-6 text-[#686868]">
              Good deals, useful benefits and exclusive rewards for our
              customers.
            </p>
          </div>

          <Link
            href="/kits"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#800020] transition-colors hover:text-[#202124]"
          >
            Explore grocery kits
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Loyalty membership */}
      <section className="mx-auto mt-4 max-w-6xl px-4 sm:px-6">
        <LoyaltyAccessCard />
      </section>

      {/* All grocery kit offers */}
      <section className="mx-auto max-w-6xl px-3 pb-5 pt-3 sm:px-6 sm:pb-8 sm:pt-5">
        <div className="mb-3 flex items-end justify-between gap-2 sm:mb-4 sm:gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#800020]">
              Special kit pricing
            </p>
            <h2 className="mt-1 text-xl font-black tracking-tight sm:text-2xl">
              Grocery Kit Offers
            </h2>
            <p className="mt-1 text-xs text-[#686868]">
              Explore all our grocery kits and their savings.
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-[#800020]/10 px-3 py-1.5 text-[10px] font-bold text-[#800020]">
            {groceryKits.length} Kits
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
          {groceryKits.map((kit) => {
            const hasOffer =
              typeof kit.mrp === "number" && kit.mrp > kit.price;

            const savings = hasOffer ? kit.mrp! - kit.price : 0;

            const discount = hasOffer
              ? Math.round((savings / kit.mrp!) * 100)
              : 0;

            return (
              <article
                key={kit.id}
                className="group flex min-w-0 flex-row overflow-hidden rounded-xl sm:flex-col border border-[#E5DEC9] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#800020]/30 hover:shadow-lg"
              >
                <Link
                  href={`/kits/${kit.slug}`}
                  className="relative block aspect-square w-[34%] shrink-0 overflow-hidden bg-[#FAF7EF] sm:aspect-[3/2] sm:w-full"
                >
                  <Image
                    src="/images/Rashid Mega Mart Grocery Bag.png"
                    alt={kit.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-contain p-2 sm:p-3 transition-transform duration-300 group-hover:scale-105"
                  />

                  {hasOffer && (
                    <span className="absolute left-2 top-2 rounded-md bg-[#168447] px-2 py-1 text-[10px] font-extrabold text-white shadow-sm">
                      {discount}% OFF
                    </span>
                  )}
                </Link>

                <div className="flex min-w-0 flex-1 flex-col p-2 sm:p-3">
                  <h3 className="line-clamp-2 text-xs font-extrabold sm:min-h-8 leading-4 text-[#202124] sm:text-sm">
                    {kit.name}
                  </h3>

                  <p className="mt-1 text-[10px] text-[#686868]">
                    {kit.items.length} items included
                  </p>

                  <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="text-base font-black text-[#800020] sm:text-lg">
                      ₹{kit.price.toLocaleString("en-IN")}
                    </span>

                    {hasOffer && (
                      <span className="text-[10px] font-medium text-[#8A877F] line-through">
                        ₹{kit.mrp!.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>

                  {hasOffer ? (
                    <p className="mt-1 inline-flex w-fit rounded-md bg-[#168447]/10 px-2 py-1 text-[10px] font-extrabold text-[#168447]">
                      You Save ₹{savings.toLocaleString("en-IN")}
                    </p>
                  ) : (
                    <p className="mt-1 inline-flex w-fit rounded-md bg-[#FAF7EF] px-2 py-1 text-[10px] font-bold text-[#686868]">
                      Kit Price
                    </p>
                  )}

                  <Link
                    href={`/kits/${kit.slug}`}
                    className="mt-2 flex min-h-8 items-center justify-center gap-1.5 rounded-lg sm:mt-auto bg-[#800020] px-2 py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#650019]"
                  >
                    View Kit
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      {/* Membership benefits */}
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14">
        <div className="mb-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#800020]">
            Customer benefits
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
            More reasons to shop with us.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 border-y border-[#202124]/10 py-5 sm:grid-cols-3 sm:gap-7">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div key={benefit.title} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white">
                  <Icon size={17} className="text-[#800020]" />
                </div>

                <div>
                  <h3 className="text-sm font-bold">{benefit.title}</h3>
                  <p className="mt-1 text-xs leading-5 text-[#686868]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Browse kits */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <Link
          href="/kits"
          className="flex items-center justify-between rounded-lg bg-[#800020] px-5 py-4 text-white transition-colors hover:bg-[#650019] sm:px-7"
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-white/65">
              Ready to shop?
            </p>
            <h2 className="mt-1 text-base font-bold sm:text-lg">
              Explore our grocery kits
            </h2>
          </div>

          <ArrowRight size={20} />
        </Link>
      </section>
    </main>
  );
}




