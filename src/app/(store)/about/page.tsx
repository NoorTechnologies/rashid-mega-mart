"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Store,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const WHATSAPP_URL = `https://wa.me/918962531603?text=${encodeURIComponent(
  "Namaste Rashid Mega Mart, I want to know more about your monthly grocery kits."
)}`;
const PHONE_HREF = "tel:+918962531603";
const STORE_MAP_URL = "https://maps.app.goo.gl/peGoceS36ZfBqKsdA";
const STORE_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Ghoghar,+Rewa,+Madhya+Pradesh&output=embed";

const kitModes = [
  {
    id: "saver",
    label: "Saver",
    fit: "1–2 people",
    summary:
      "Core atta, rice, dal, oil, and masalas sized for smaller monthly refills.",
  },
  {
    id: "family",
    label: "Family",
    fit: "3–5 members",
    summary:
      "Balanced staples paired with Bikaner snacks and daily kitchen essentials.",
  },
  {
    id: "joint",
    label: "Joint",
    fit: "Larger homes",
    summary:
      "Higher-volume sacks and household packs coordinated in one WhatsApp thread.",
  },
] as const;

const differentiators = [
  {
    code: "01",
    title: "Bikaner distribution connection",
    detail:
      "Grounded in wholesale/distribution familiarity, not just third-party resale guesswork.",
  },
  {
    code: "02",
    title: "Monthly grocery kits",
    detail:
      "Built around repeat household lists so you do not rebuild a cart every month.",
  },
  {
    code: "03",
    title: "Direct WhatsApp ordering",
    detail:
      "Confirm items, quantities, and delivery slots with the actual Ghoghar counter.",
  },
  {
    code: "04",
    title: "COD & UPI on delivery",
    detail:
      "Pay at the doorstep once staples arrive — no forced advance checkout.",
  },
];

const serveSteps = [
  { step: "01", label: "Explore kits", note: "Pick a household bundle" },
  { step: "02", label: "Order on WhatsApp", note: "Share list & address" },
  { step: "03", label: "Store confirms", note: "Stock & slot verified" },
  { step: "04", label: "Doorstep delivery", note: "Free up to 5 KM" },
  { step: "05", label: "Cash or UPI", note: "Settled on arrival" },
];

interface AboutPageProps {
  /** Pass real photo path once available (e.g. "/images/mohd-rashid.jpg"). Never use AI portraits. */
  ownerPhotoSrc?: string;
  /** Optional real store/packing photos for Local Presence. */
  storePhotos?: { src: string; alt: string; caption: string }[];
}

export default function AboutPage({
  ownerPhotoSrc,
  storePhotos = [],
}: AboutPageProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [selectedKit, setSelectedKit] =
    useState<(typeof kitModes)[number]["id"]>("family");
  const [showMap, setShowMap] = useState(false);

  const activeKit = kitModes.find((k) => k.id === selectedKit) ?? kitModes[1];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".rmm-hero-item", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      gsap.utils.toArray<HTMLElement>(".rmm-band").forEach((band) => {
        gsap.from(band, {
          y: 18,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: band,
            start: "top 90%",
            once: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <main
      ref={rootRef}
      className="min-h-screen overflow-x-clip bg-[#FAF7EF] text-[#202124]"
    >
      {/* 1. HERO / BRAND INTRODUCTION */}
      <header className="border-b border-[#800020]/15 bg-[#FAF7EF]">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div className="min-w-0">
            <div className="rmm-hero-item flex items-center gap-2.5 text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#168447]">
              <span className="h-2 w-2 rounded-full bg-[#F7C928]" />
              <span>Ghoghar, Rewa · Madhya Pradesh</span>
            </div>

            <h1 className="rmm-hero-item mt-3 text-[clamp(2.4rem,8.5vw,5.2rem)] font-black leading-[0.94] tracking-[-0.055em] text-[#800020]">
              Rashid Mega Mart{" "}
              <span className="block font-serif text-[0.72em] font-normal italic text-[#202124]">
                staples &amp; kits built for Rewa.
              </span>
            </h1>

            <p className="rmm-hero-item mt-4 max-w-xl text-sm leading-6 text-[#57524B] sm:text-base">
              A local grocery house in Ghoghar bringing everyday essentials and
              ready-made monthly grocery kits together — backed by Bikaner
              distribution roots and direct counter support.
            </p>

            <div className="rmm-hero-item mt-5 flex flex-wrap gap-2.5">
              <Link
                href="/kits"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#800020] px-5 text-xs font-bold uppercase tracking-[0.12em] text-[#FAF7EF] transition hover:bg-[#640018] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#800020]"
              >
                Explore Kits
                <ArrowUpRight size={15} />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#168447] px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#116A38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168447]"
              >
                <MessageCircle size={15} />
                WhatsApp
              </a>
            </div>
          </div>

          <div className="rmm-hero-item mx-auto flex w-full max-w-[290px] flex-col items-center rounded-3xl border border-[#800020]/15 bg-white p-5 shadow-[0_18px_40px_-26px_rgba(128,0,32,0.35)] lg:ml-auto">
            <div className="relative h-36 w-36 sm:h-40 sm:w-40">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart original logo"
                fill
                priority
                sizes="160px"
                className="object-contain"
              />
            </div>
            <div className="mt-3 flex w-full items-center justify-between border-t border-[#202124]/10 pt-3 text-[10px] font-bold uppercase tracking-[0.16em]">
              <span className="text-[#800020]">5 KM Free Delivery</span>
              <span className="rounded bg-[#F7C928]/35 px-2 py-0.5 text-[#5C4400]">
                COD · UPI
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* 2. OUR STORY */}
      <section className="rmm-band border-b border-[#202124]/12 px-4 py-9 sm:px-6 sm:py-13 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[260px_1fr] lg:gap-12">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#800020]">
              02 · Our Story
            </p>
            <h2 className="mt-1.5 text-2xl font-black tracking-[-0.035em] sm:text-4xl">
              Why we started in Ghoghar.
            </h2>
          </div>

          <div className="grid gap-4 text-sm leading-7 text-[#48443D] sm:grid-cols-2 sm:gap-8">
            <p>
              Rashid Mega Mart began with practical trade roots — connected to
              Bikaner product distribution — which kept us close to how
              households actually buy and restock staples across Rewa.
            </p>
            <p>
              Watching families juggle fragmented lists every month made our
              purpose clear: make routine grocery planning predictable, honest
              in weight, and easy to confirm without middleman confusion.
            </p>
          </div>
        </div>
      </section>

      {/* 3. WHY MONTHLY GROCERY KITS? */}
      <section className="rmm-band bg-[#800020] px-4 py-9 text-[#FAF7EF] sm:px-6 sm:py-13 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#F7C928]">
              03 · Why Monthly Kits?
            </p>
            <h2 className="mt-1.5 text-2xl font-black tracking-[-0.035em] sm:text-4xl">
              One list instead of ten errands.
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/85">
              Arranging monthly groceries from scratch takes time. Our kits
              group core household items by family size so you can explore
              essentials in one place and adjust what you need.
            </p>
          </div>

          <div className="rounded-2xl bg-[#FAF7EF] p-4 text-[#202124] sm:p-5">
            <div className="flex flex-wrap gap-1.5 border-b border-[#202124]/12 pb-3">
              {kitModes.map((mode) => {
                const active = mode.id === selectedKit;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSelectedKit(mode.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? "bg-[#800020] text-[#F7C928]"
                        : "bg-white text-[#57524B] hover:text-[#800020]"
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#168447]">
              Fit · {activeKit.fit}
            </p>
            <p className="mt-1 text-sm leading-6 text-[#36332E]">
              {activeKit.summary}
            </p>
          </div>
        </div>
      </section>

      {/* 4. WHAT MAKES US DIFFERENT */}
      <section className="rmm-band border-b border-[#202124]/12 px-4 py-9 sm:px-6 sm:py-13 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#168447]">
                04 · What Makes Us Different
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-[-0.035em] sm:text-4xl">
                Real strengths, zero slogans.
              </h2>
            </div>
            <p className="text-xs text-[#68645D]">
              No &ldquo;#1&rdquo; or &ldquo;cheapest&rdquo; claims — just the
              work we actually do.
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {differentiators.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-[#202124]/12 bg-white p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#800020]">
                    /{item.code}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#168447]" />
                </div>
                <h3 className="mt-2 text-base font-extrabold text-[#202124]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#5A554E] sm:text-sm">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW WE SERVE YOU */}
      <section className="rmm-band border-b border-[#202124]/12 bg-[#F3EEE3] px-4 py-9 sm:px-6 sm:py-13 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#800020]">
                05 · How We Serve You
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-[-0.035em] sm:text-4xl">
                Five clear steps to your door.
              </h2>
            </div>
            <span className="rounded-full bg-[#168447]/12 px-3 py-1 text-[11px] font-bold text-[#168447]">
              Free delivery up to 5 KM · COD / UPI
            </span>
          </div>

          <ol className="mt-5 grid gap-2.5 sm:grid-cols-5">
            {serveSteps.map((s) => (
              <li
                key={s.step}
                className="rounded-2xl border border-[#202124]/10 bg-white p-3.5"
              >
                <span className="font-mono text-xs font-black text-[#800020]">
                  {s.step}
                </span>
                <h3 className="mt-1.5 text-sm font-extrabold text-[#202124]">
                  {s.label}
                </h3>
                <p className="mt-0.5 text-xs text-[#68645D]">{s.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. MEET THE OWNER — MOHD RASHID */}
      <section className="rmm-band border-b border-[#202124]/12 px-4 py-9 sm:px-6 sm:py-13 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-6 rounded-3xl border border-[#800020]/18 bg-white p-5 sm:p-7 lg:grid-cols-[200px_1fr] lg:gap-8">
          <div className="relative mx-auto flex size-44 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#202124]/12 bg-[#FAF7EF] lg:mx-0 lg:size-48">
            {ownerPhotoSrc ? (
              <>
                <Image
                  src={ownerPhotoSrc}
                  alt="Mohd Rashid, Owner of Rashid Mega Mart"
                  fill
                  sizes="192px"
                  className="object-cover"
                />
                <span className="absolute bottom-2 right-2 flex size-9 items-center justify-center rounded-xl border border-[#800020]/20 bg-white p-1 shadow">
                  <Image
                    src="/images/logo.png"
                    alt="Rashid Mega Mart"
                    width={28}
                    height={28}
                    className="object-contain"
                  />
                </span>
              </>
            ) : (
              <div className="flex flex-col items-center gap-2 p-4 text-center">
                <Image
                  src="/images/logo.png"
                  alt="Rashid Mega Mart desk mark"
                  width={96}
                  height={96}
                  className="object-contain"
                />
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#68645D]">
                  Add real owner photo
                </span>
              </div>
            )}
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#168447]">
              06 · Meet the Owner
            </p>
            <h2 className="mt-1 text-3xl font-black tracking-[-0.04em] text-[#800020] sm:text-4xl">
              Mohd Rashid
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[#4B4740]">
              Leading day-to-day operations, kit curation, and Bikaner-linked
              sourcing from Ghoghar, Rewa — personally accountable for order
              accuracy and neighbourhood relationships.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-bold text-[#202124]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={15} className="text-[#168447]" />
                Ghoghar, Rewa Desk
              </span>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-1.5 font-mono text-[#800020] hover:underline"
              >
                <Phone size={14} />
                +91 89625 31603
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. OUR LOCAL PRESENCE */}
      <section className="rmm-band px-4 py-9 sm:px-6 sm:py-13 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#800020]">
                07 · Our Local Presence
              </p>
              <h2 className="mt-1 text-2xl font-black tracking-[-0.035em] sm:text-4xl">
                Rooted in Ghoghar, Rewa.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowMap((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#202124]/15 bg-white px-3.5 py-2 text-xs font-bold text-[#202124] transition hover:border-[#800020]"
              >
                <Store size={14} className="text-[#800020]" />
                {showMap ? "Hide Map" : "Load Map Pin"}
              </button>
              <a
                href={STORE_MAP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#800020] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#640018]"
              >
                <MapPin size={14} />
                Directions
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {showMap && (
            <div className="mt-4 h-[240px] w-full overflow-hidden rounded-2xl border border-[#202124]/12 bg-[#EAE4D3] sm:h-[280px]">
              <iframe
                title="Rashid Mega Mart Ghoghar Rewa Location"
                src={STORE_MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                style={{
                  width: "100%",
                  height: "100%",
                  maxWidth: "none",
                  border: 0,
                  display: "block",
                }}
              />
            </div>
          )}

          {storePhotos.length > 0 ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {storePhotos.map((photo) => (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded-2xl border border-[#202124]/12 bg-white"
                >
                  <div className="relative aspect-[4/3] w-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="px-3.5 py-2.5 text-xs text-[#5A554E]">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="mt-4 flex items-center gap-2 text-xs text-[#68645D]">
              <ShieldCheck size={15} className="shrink-0 text-[#168447]" />
              <span>
                Free delivery coverage up to 5 KM around Ghoghar on confirmed
                orders. Add real store/packing photos via{" "}
                <code className="font-mono text-[#800020]">storePhotos</code>.
              </span>
            </p>
          )}
        </div>
      </section>

      {/* 8. CLOSING CTA */}
      <footer className="bg-[#168447] px-4 py-10 text-[#FAF7EF] sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#F7C928]">
              Rashid Mega Mart · Ghoghar, Rewa
            </p>
            <h2 className="mt-1.5 text-3xl font-black tracking-[-0.04em] sm:text-5xl">
              Your everyday grocery needs,{" "}
              <span className="font-serif font-normal italic text-[#F7C928]">
                closer to home.
              </span>
            </h2>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link
              href="/kits"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#F7C928] px-5 text-xs font-extrabold uppercase tracking-[0.12em] text-[#202124] transition hover:-translate-y-0.5"
            >
              Explore Grocery Kits
              <ArrowRight size={15} />
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/50 px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-[#168447]"
            >
              Contact on WhatsApp
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}