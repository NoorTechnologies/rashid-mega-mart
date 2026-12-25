"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Phone,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  CreditCard,
  ClipboardCheck,
  Clock3,
} from "lucide-react";

const WHATSAPP_NUMBER = "918962531603";
const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Rashid Mega Mart, I need help with a grocery kit."
)}`;
const PHONE = "tel:+918962531603";
const STORE_MAP_URL = "https://maps.app.goo.gl/peGoceS36ZfBqKsdA";
const STORE_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Ghoghar,+Rewa,+Madhya+Pradesh&output=embed";

const contactCards = [
  {
    title: "WhatsApp",
    description: "Fast replies for grocery kits & stock.",
    action: "Start chat",
    href: WHATSAPP,
    external: true,
    accent: "border-[#168447]/30",
    badge: "bg-[#168447]/10 text-[#168447]",
    linkColor: "text-[#168447]",
    icon: "whatsapp" as const,
  },
  {
    title: "Phone",
    description: "Speak directly with our Rewa desk.",
    action: "+91 89625 31603",
    href: PHONE,
    external: false,
    accent: "border-[#F7C928]/60",
    badge: "bg-[#F7C928]/25 text-[#6E5200]",
    linkColor: "text-[#6E5200]",
    icon: "phone" as const,
  },
  {
    title: "Store",
    description: "Ghoghar, Rewa, Madhya Pradesh.",
    action: "Get directions",
    href: STORE_MAP_URL,
    external: true,
    accent: "border-[#800020]/25",
    badge: "bg-[#800020]/10 text-[#800020]",
    linkColor: "text-[#800020]",
    icon: "location" as const,
  },
];

const benefits = [
  {
    title: "Free delivery",
    description: "Up to 5 KM on confirmed orders.",
    icon: Truck,
    tone: "bg-[#168447]/10 text-[#168447]",
  },
  {
    title: "Easy payment",
    description: "Cash on delivery or UPI at doorstep.",
    icon: CreditCard,
    tone: "bg-[#F7C928]/25 text-[#6E5200]",
  },
  {
    title: "Verified kits",
    description: "Checked by our team before dispatch.",
    icon: ClipboardCheck,
    tone: "bg-[#800020]/10 text-[#800020]",
  },
];

export default function ContactPage() {
  const [mapFailed, setMapFailed] = useState(false);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#FAF7EF] pb-16 text-[#202124]">
      <div className="mx-auto max-w-5xl px-4 pt-5 sm:px-6 sm:pt-9">
        {/* Header / Hero */}
        <section className="flex flex-col items-start justify-between gap-4 border-b border-[#202124]/12 pb-6 sm:flex-row sm:items-end">
          <div className="flex items-center gap-3.5">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-[#800020]/15 bg-white p-2.5 shadow-sm sm:size-16">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart"
                width={64}
                height={64}
                priority
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#800020]">
                Contact · Ghoghar, Rewa
              </p>
              <h1 className="mt-0.5 text-3xl font-black tracking-[-0.04em] sm:text-4xl">
                Talk to <span className="text-[#800020]">Rashid Mega Mart</span>
              </h1>
              <p className="mt-1 text-xs text-[#5E5A53] sm:text-sm">
                Kit enquiries, local delivery slots, and direct store support.
              </p>
            </div>
          </div>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#168447] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#116A38]"
          >
            <Image
              src="/Whatsapp-3d.svg"
              alt=""
              width={18}
              height={18}
              unoptimized
              className="size-4 object-contain"
            />
            WhatsApp now
            <ArrowUpRight size={14} />
          </a>
        </section>

        {/* Direct Channels */}
        <section
          aria-label="Contact channels"
          className="mt-6 grid gap-3 sm:grid-cols-3"
        >
          {contactCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target={card.external ? "_blank" : undefined}
              rel={card.external ? "noreferrer" : undefined}
              className={`group flex flex-col justify-between rounded-2xl border bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-md ${card.accent}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex size-9 items-center justify-center rounded-xl ${card.badge}`}
                  >
                    {card.icon === "phone" ? (
                      <Phone size={17} />
                    ) : card.icon === "location" ? (
                      <MapPin size={17} />
                    ) : (
                      <Image
                        src="/Whatsapp-3d.svg"
                        alt=""
                        width={20}
                        height={20}
                        unoptimized
                        className="size-5 object-contain"
                      />
                    )}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#F7C928]" />
                </div>

                <h2 className="mt-3 text-sm font-extrabold text-[#202124]">
                  {card.title}
                </h2>
                <p className="mt-1 text-xs leading-5 text-[#68645D]">
                  {card.description}
                </p>
              </div>

              <span
                className={`mt-3.5 inline-flex items-center gap-1 text-xs font-bold ${card.linkColor}`}
              >
                {card.action}
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </a>
          ))}
        </section>

        {/* Map + Store Leadership */}
        <section className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#202124]/12 bg-white">
            <div className="flex items-center justify-between gap-2 border-b border-[#202124]/10 bg-[#FAF7EF] px-4 py-3">
              <div className="min-w-0">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#800020]">
                  Store Location
                </h2>
                <p className="truncate text-xs text-[#5E5A53]">
                  Ghoghar, Rewa, Madhya Pradesh
                </p>
              </div>
              <a
                href={STORE_MAP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#800020] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#650019]"
              >
                Directions
                <ArrowUpRight size={13} />
              </a>
            </div>

            <div className="relative h-[230px] w-full overflow-hidden bg-[#EAE4D3] sm:h-[260px]">
              {!mapFailed ? (
                <iframe
                  title="Rashid Mega Mart Ghoghar Rewa Map"
                  src={STORE_MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  onError={() => setMapFailed(true)}
                  style={{
                    width: "100%",
                    height: "100%",
                    maxWidth: "none",
                    border: 0,
                    display: "block",
                  }}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 px-4 text-center">
                  <MapPin size={22} className="text-[#800020]" />
                  <p className="text-xs font-bold text-[#202124]">
                    Ghoghar, Rewa, Madhya Pradesh
                  </p>
                  <a
                    href={STORE_MAP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#800020] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    Open in Google Maps
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col justify-between rounded-2xl border border-[#800020]/15 bg-white p-5">
            <div>
              <span className="inline-block rounded-full bg-[#F7C928]/30 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#6E5200]">
                Store Desk
              </span>
              <h2 className="mt-2.5 text-2xl font-black tracking-tight text-[#202124]">
                Mohd Rashid
              </h2>
              <p className="text-xs font-bold text-[#168447]">
                Owner · Rashid Mega Mart
              </p>
              <p className="mt-3 text-xs leading-6 text-[#5E5A53]">
                Daily staples, honest weights, and straightforward delivery for
                families across Rewa.
              </p>
              <div className="mt-3.5 flex items-center gap-2 text-xs text-[#202124]">
                <Clock3 size={14} className="shrink-0 text-[#800020]" />
                <span>Mon–Sun · Store hours on WhatsApp</span>
              </div>
            </div>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-[#800020] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#650019]"
            >
              Message Mohd Rashid
              <ArrowUpRight size={14} />
            </a>
          </div>
        </section>

        {/* Service Notes */}
        <section className="mt-6 grid gap-3 sm:grid-cols-3">
          {benefits.map(({ title, description, icon: Icon, tone }) => (
            <div
              key={title}
              className="flex items-center gap-3 rounded-2xl border border-[#202124]/10 bg-white p-3.5"
            >
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tone}`}
              >
                <Icon size={18} />
              </div>
              <div>
                <h3 className="text-xs font-extrabold text-[#202124]">
                  {title}
                </h3>
                <p className="mt-0.5 text-[11px] leading-4 text-[#68645D]">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Trust Line */}
        <div className="mt-7 flex items-center justify-center gap-2 border-t border-[#202124]/10 pt-5 text-center text-xs text-[#68645D]">
          <ShieldCheck size={15} className="text-[#168447]" />
          <span>Your neighbourhood grocery store · Rashid Mega Mart</span>
        </div>
      </div>
    </main>
  );
}