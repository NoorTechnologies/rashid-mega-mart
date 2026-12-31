import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft, ChevronDown,
  ArrowUpRight,
  Check,
  Package,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { groceryKits } from "@/data/kits";
import KitQuickAddButton from "@/components/kits/KitQuickAddButton";
import PricedKitCustomizer from "@/components/kits/PricedKitCustomizer";
import BulletRiceFamilyKitCustomizer from "@/components/kits/BulletRiceFamilyKitCustomizer";
import Kit1100Customizer from "@/components/kits/Kit1100Customizer";
import Kit559Customizer from "@/components/kits/Kit559Customizer";
import CompleteEssentialsKitCustomizer from "@/components/kits/CompleteEssentialsKitCustomizer";
import PremiumFamilyKitCustomizer from "@/components/kits/PremiumFamilyKitCustomizer";
import SpecialValueKitCustomizer from "@/components/kits/SpecialValueKitCustomizer";
import KinkiRiceFamilyKitCustomizer from "@/components/kits/KinkiRiceFamilyKitCustomizer";
import GrandFamily6270Customizer from "@/components/kits/GrandFamily6270Customizer";
import HappyFamilyKitCustomizer from "@/components/kits/HappyFamilyKitCustomizer";
import BookingClient from "@/components/BookingClient";

export function generateStaticParams() {
  return groceryKits.map((kit) => ({ slug: kit.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN")}`;

export default async function KitDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const kit = groceryKits.find((item) => item.slug === slug);

  if (!kit) notFound();

  const sellingPrice = kit.price;
  const mrp = kit.mrp;
  const hasOffer =
    typeof mrp === "number" && mrp > sellingPrice;

  const savings =
    typeof mrp === "number" && mrp > sellingPrice
      ? mrp - sellingPrice
      : 0;

  const discountPercent =
    typeof mrp === "number" && mrp > sellingPrice
      ? Math.round((savings / mrp) * 100)
      : 0;

  return (
    <main className="min-h-screen overflow-hidden bg-[#FAF7EF] text-[#202124]">
      <style>{`
        @keyframes kitReveal {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes imageReveal {
          from { opacity: 0; transform: scale(.94) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .kit-reveal {
          animation: kitReveal .65s cubic-bezier(.2,.7,.2,1) both;
        }
        .kit-image-reveal {
          animation: imageReveal .85s cubic-bezier(.2,.7,.2,1) both;
        }
        .kit-item {
          transition: background .25s ease, transform .25s ease,
            border-color .25s ease, box-shadow .25s ease;
        }
        .kit-item:hover {
          transform: translateX(4px);
          background: #fff;
          border-color: rgba(128,0,32,.16);
          box-shadow: 0 5px 18px rgba(32,33,36,.045);
        }
        .kit-item:hover .kit-item-number {
          background: #800020;
          color: white;
        }
        .kit-item-number {
          transition: background .25s ease, color .25s ease;
        }
        @media (prefers-reduced-motion: reduce) {
          .kit-reveal, .kit-image-reveal { animation: none; }
          .kit-item { transition: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 pb-10 pt-4 sm:px-6 sm:pt-6 lg:px-8">
        <Link
          href="/kits"
          className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold tracking-wide text-[#686868] transition hover:text-[#800020]"
        >
          <ArrowLeft size={14} />
          ALL GROCERY KITS
        </Link>

        <div className="grid gap-5 lg:grid-cols-[1fr_0.95fr] lg:gap-8">
          <section className="kit-reveal">
            <div className="relative flex min-h-[285px] items-center justify-center overflow-hidden rounded-2xl border border-[#800020]/10 bg-gradient-to-br from-[#F4ECE0] via-[#F7C928]/10 to-[#E6D7C3] p-5 sm:min-h-[390px]">
              <div className="absolute left-4 top-4 z-20 rounded-full bg-[#800020] px-3 py-1.5 text-[9px] font-bold tracking-[0.14em] text-white">
                RASHID MEGA MART
              </div>

              {hasOffer && (
                <span className="absolute bottom-4 right-4 z-20 rounded-full bg-[#F7C928] px-3 py-1.5 text-[10px] font-extrabold text-[#202124]">
                  {discountPercent}% OFF
                </span>
              )}

              <Image
                src="/hero.png"
                alt={`${kit.name} grocery kit`}
                width={500}
                height={520}
                priority
                sizes="(max-width: 639px) 90vw, 500px"
                className="kit-image-reveal relative z-10 h-auto max-h-[265px] w-full max-w-[310px] object-contain drop-shadow-[0_15px_18px_rgba(32,33,36,0.15)] transition-transform duration-700 hover:scale-105 sm:max-h-[340px]"
              />
            </div>

            <div className="mt-3 grid grid-cols-3 overflow-hidden rounded-xl border border-[#e7dfd2] bg-white/70">
              <div className="p-2.5 sm:p-3">
                <Package size={17} className="mb-1.5 text-[#800020]" />
                <p className="text-[10px] font-bold">Essentials</p>
                <p className="mt-0.5 text-[9px] text-[#686868]">Daily needs</p>
              </div>
              <div className="border-x border-[#e7dfd2] p-2.5 sm:p-3">
                <Truck size={17} className="mb-1.5 text-[#168447]" />
                <p className="text-[10px] font-bold">Free delivery</p>
                <p className="mt-0.5 text-[9px] text-[#686868]">Up to 5 KM</p>
              </div>
              <div className="p-2.5 sm:p-3">
                <ShieldCheck size={17} className="mb-1.5 text-[#b58b19]" />
                <p className="text-[10px] font-bold">Order approval</p>
                <p className="mt-0.5 text-[9px] text-[#686868]">Owner confirmed</p>
              </div>
            </div>
          </section>

          <section className="kit-reveal" style={{ animationDelay: "100ms" }}>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-md bg-[#168447] px-2.5 py-1 text-[9px] font-bold tracking-wider text-white">
                GROCERY KIT
              </span>
              {hasOffer && (
                <span className="rounded-md bg-[#F7C928] px-2.5 py-1 text-[9px] font-extrabold text-[#202124]">
                  SAVE {discountPercent}%
                </span>
              )}
            </div>

            <h1 className="text-[29px] font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-[39px]">
              {kit.name}
            </h1>

            <p className="mt-2 max-w-lg text-[12px] leading-[1.7] text-[#686868] sm:text-[13px]">
              {kit.description}
            </p>

            <div className="relative mt-4 overflow-hidden rounded-xl border border-[#800020]/15 bg-white px-4 py-3">
              <div className="absolute right-0 top-0 h-full w-1 bg-[#F7C928]" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="mb-0.5 text-[9px] font-bold tracking-[0.12em] text-[#686868]">
                    {hasOffer ? "SPECIAL KIT PRICE" : "KIT PRICE"}
                  </p>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-[30px] font-extrabold tracking-tight text-[#800020]">
                      {formatPrice(sellingPrice)}
                    </span>
                    {hasOffer && (
                      <span className="text-[12px] text-[#999] line-through">
                        {formatPrice(kit.mrp!)}
                      </span>
                    )}
                  </div>
                </div>

                {hasOffer && (
                  <div className="rounded-lg bg-[#168447]/10 px-3 py-2 text-right">
                    <p className="text-[9px] font-bold text-[#168447]">
                      YOU SAVE
                    </p>
                    <p className="text-[15px] font-extrabold text-[#168447]">
                      {formatPrice(savings)}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5">
              <details className="group overflow-hidden rounded-xl border border-[#e9e2d6] bg-white/65">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-3 [&::-webkit-details-marker]:hidden">
                  <div className="min-w-0">
                    <p className="text-[9px] font-extrabold tracking-[0.16em] text-[#800020]">
                      INSIDE YOUR BAG
                    </p>
                    <h2 className="mt-0.5 text-[18px] font-extrabold tracking-tight">
                      What&apos;s included<span className="text-[#800020]">.</span>
                    </h2>
                    <p className="mt-0.5 text-[10px] text-[#686868]">
                      सामान की पूरी लिस्ट देखें
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="rounded-full bg-[#202124] px-3 py-1.5 text-[9px] font-bold text-white">
                      {kit.items.length} PRODUCTS
                    </span>
                    <ChevronDown
                      size={18}
                      className="shrink-0 text-[#800020] transition-transform duration-300 group-open:rotate-180"
                    />
                  </div>
                </summary>

                <div className="border-t border-[#e9e2d6] p-2">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {kit.items.map((item, index) => (
                      <div
                        key={`${item.name}-${index}`}
                        className="kit-item flex min-h-[53px] items-center gap-2.5 rounded-xl border border-[#e9e2d6] bg-white/65 px-2.5 py-2"
                      >
                        <span className="kit-item-number flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F7C928]/35 text-[10px] font-extrabold text-[#800020]">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="min-w-0 flex-1 text-[11px] font-bold leading-snug text-[#202124]">
                          {item.name}
                        </span>

                        <span className="shrink-0 rounded-md bg-[#168447]/10 px-2 py-1 text-[9px] font-extrabold text-[#168447]">
                          {item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </details>
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#168447]/20 bg-[#168447]/[0.06] px-3 py-2.5">
              <Check size={15} className="mt-0.5 shrink-0 text-[#168447]" />
              <p className="text-[10px] leading-relaxed text-[#444]">
                Free delivery up to 5 KM. Final availability and order details
                will be confirmed by Rashid Mega Mart.
              </p>
            </div>

            <div className="mt-4 transition-transform duration-300 hover:-translate-y-0.5">
              {kit.id === "kit-549" && <PricedKitCustomizer />}
              {kit.id === "kit-5320" && <BulletRiceFamilyKitCustomizer />}
              {kit.id === "budget-kit" && <Kit1100Customizer />}
              {kit.id === "kit-559" && <Kit559Customizer />}
          {kit.name === "Complete Essentials Grocery Kit" && <CompleteEssentialsKitCustomizer />}
              {kit.id === "family-kit" && <HappyFamilyKitCustomizer />}
              {kit.id === "premium-kit" && <PremiumFamilyKitCustomizer />}
              {kit.id === "special-kit" && <SpecialValueKitCustomizer />}
              {kit.id === "kit-4119" && <KinkiRiceFamilyKitCustomizer />}
              {kit.id === "kit-6270" && <GrandFamily6270Customizer />}
          <KitQuickAddButton kitId={kit.id} />
            </div>

                        <BookingClient initialKitId={kit.id} compact />
<Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold text-[#800020] transition-colors hover:text-[#168447]"
            >
              Need help? Contact us
              <ArrowUpRight size={13} />
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
