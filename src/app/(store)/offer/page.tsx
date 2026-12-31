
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




