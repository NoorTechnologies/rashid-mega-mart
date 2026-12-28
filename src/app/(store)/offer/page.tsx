
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Gift,
  MapPin,
  Wallet,
  Users,
} from "lucide-react";

import LoyaltyAccessCard from "@/components/offers/LoyaltyAccessCard";
import {
  FIRST_ORDER_OFFER_DISCOUNT,
  FIRST_ORDER_OFFER_MIN_SUBTOTAL,
} from "@/lib/offers";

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

      {/* First order offer */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <article className="relative flex min-h-[205px] aspect-[1.75/1] w-full flex-col justify-between overflow-hidden rounded-xl bg-[#080808] p-5 text-white sm:min-h-[245px] sm:p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart"
                width={38}
                height={38}
                className="h-9 w-9 rounded-full object-contain"
              />
              <span className="text-xs font-semibold tracking-wide text-white">
                RASHID MEGA MART
              </span>
            </div>

            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-white/55 sm:text-[10px]">
              Welcome offer
            </span>
          </div>

          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55 sm:text-xs">
                First order special
              </p>
              <h2 className="text-3xl font-bold tracking-[-0.05em] text-[#F7C928] sm:text-5xl">
                ₹{FIRST_ORDER_OFFER_DISCOUNT} OFF
              </h2>
              <p className="mt-2 text-[11px] text-white/65 sm:text-sm">
                On your first eligible order
              </p>
            </div>

            <Link
              href="/kits"
              className="mb-1 inline-flex shrink-0 items-center gap-1.5 rounded-md bg-[#F7C928] px-3 py-2 text-[11px] font-bold text-[#202124] transition-colors hover:bg-white sm:px-5 sm:py-3 sm:text-sm"
            >
              Shop now
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="border-t border-white/15 pt-3">
            <p className="text-[10px] text-white/55 sm:text-xs">
              Minimum order value: ₹{FIRST_ORDER_OFFER_MIN_SUBTOTAL}
            </p>
          </div>
        </article>
      </section>

      {/* Referral offer */}
      <section className="mx-auto mt-4 max-w-6xl px-4 sm:px-6">
        <article className="relative flex min-h-[205px] aspect-[1.75/1] w-full flex-col justify-between overflow-hidden rounded-xl bg-[#080808] p-5 text-white sm:min-h-[245px] sm:p-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart"
                width={38}
                height={38}
                className="h-9 w-9 rounded-full object-contain"
              />
              <span className="text-xs font-semibold tracking-wide">
                RASHID MEGA MART
              </span>
            </div>

            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#168447] sm:text-[10px]">
              Refer & share
            </span>
          </div>

          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55 sm:text-xs">
                Padosi Parchi
              </p>
              <h2 className="text-2xl font-bold tracking-[-0.04em] sm:text-4xl">
                Share the goodness.
              </h2>
              <p className="mt-2 text-[11px] text-white/65 sm:text-sm">
                Share your referral code with your neighbours.
              </p>
            </div>

            <div className="shrink-0 border border-white/20 px-3 py-2.5 text-center sm:px-5 sm:py-3">
              <span className="block text-[9px] uppercase tracking-wider text-white/50">
                Referral code
              </span>
              <span className="mt-1 block text-sm font-bold tracking-[0.12em] text-[#F7C928] sm:text-lg">
                RASHID50
              </span>
            </div>
          </div>

          <div className="border-t border-white/15 pt-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white transition-colors hover:text-[#F7C928] sm:text-xs"
            >
              Know more
              <ArrowRight size={14} />
            </Link>
          </div>
        </article>
      </section>

      {/* Loyalty membership */}
      <section className="mx-auto mt-4 max-w-6xl px-4 sm:px-6">
        <LoyaltyAccessCard />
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

      {/* Al Noor technology partner */}
      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="overflow-hidden rounded-lg">
          <Image
            src="/images/tech-partner-banner.png"
            alt="Crafted and engineered by Al Noor Technologies"
            width={1728}
            height={576}
            className="h-auto w-full object-cover"
          />
        </div>
      </section>
    </main>
  );
}
