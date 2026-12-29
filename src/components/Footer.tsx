"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  MapPin,
  Phone,
  ShoppingBag,
  ShieldCheck,
  Truck,
  CreditCard,
} from "lucide-react";
import { groceryKits } from "@/data/kits";

gsap.registerPlugin(ScrollTrigger);

const storeLinks = [
  { label: "Home", href: "/" },
  { label: "All Kits", href: "/kits" },
  { label: "Offers", href: "/offer" },
  { label: "Cart", href: "/cart" },
  { label: "Contact", href: "/contact" },
  { label: "More", href: "/more" },
];

const supportLinks = [
  { label: "Support", href: "/contact" },
  { label: "Delivery", href: "/delivery-policy" },
  { label: "Policies", href: "/privacy-policy" },
  { label: "FAQs", href: "/more" },
];

type FlipKey = "brand" | "explore" | "kits" | "care";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Record<FlipKey, HTMLDivElement | null>>({
    brand: null,
    explore: null,
    kits: null,
    care: null,
  });

  const [flipped, setFlipped] = useState<Record<FlipKey, boolean>>({
    brand: false,
    explore: false,
    kits: false,
    care: false,
  });

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-smooth-card",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: footer,
            start: "top 94%",
            once: true,
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  const toggleFlip = (key: FlipKey) => {
    setFlipped((prev) => {
      const next = !prev[key];
      const node = cardRefs.current[key];
      if (node) {
        gsap.to(node, {
          rotateY: next ? 180 : 0,
          duration: 0.8,
          ease: "power3.inOut",
        });
      }
      return { ...prev, [key]: next };
    });
  };

  const handleKey = (e: React.KeyboardEvent<HTMLDivElement>, key: FlipKey) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip(key);
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative isolate overflow-hidden border-t border-[#800020]/12 bg-[#FAF7EF] pb-20 text-[#202124] md:pb-6"
    >
      {/* Subtle cream-toned ambient washes */}
      <div className="pointer-events-none absolute -left-24 top-6 -z-10 h-56 w-56 rounded-full bg-[#F7C928]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-6 -z-10 h-56 w-56 rounded-full bg-[#800020]/10 blur-3xl" />

      <div className="mx-auto max-w-[1440px] px-3 pt-5 sm:px-6 sm:pt-8 lg:px-10">
        {/* Header */}
        <div className="footer-smooth-card mb-3 flex items-end justify-between gap-2 border-b border-[#800020]/12 pb-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#800020]">
              Rashid Mega Mart
            </p>
            <h2 className="text-xl font-extrabold leading-tight tracking-[-0.04em] sm:text-3xl">
              Everyday essentials.{" "}
              <span className="text-[#800020]">Better value.</span>
            </h2>
          </div>
          <span className="rounded-full border border-[#800020]/15 bg-white/75 px-3 py-1 text-[10px] font-semibold text-[#800020] backdrop-blur-md">
            Tap to flip
          </span>
        </div>

        {/* Smooth Cream-Glass Flip Grid */}
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-5">
          {/* 1. Brand */}
          <div className="footer-smooth-card col-span-2 min-h-[205px] [perspective:1500px] lg:col-span-2 lg:min-h-[255px]">
            <div
              role="button"
              tabIndex={0}
              aria-pressed={flipped.brand}
              onClick={() => toggleFlip("brand")}
              onKeyDown={(e) => handleKey(e, "brand")}
              ref={(el) => {
                cardRefs.current.brand = el;
              }}
              className="relative h-full w-full cursor-pointer [transform-style:preserve-3d]"
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#800020]/15 bg-gradient-to-br from-[#800020] to-[#5B0016] p-3.5 text-[#FAF7EF] shadow-[0_12px_32px_rgba(128,0,32,0.12)] [backface-visibility:hidden] sm:p-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF7EF] p-1">
                    <Image
                      src="/images/logo.png"
                      alt="Rashid Mega Mart"
                      width={40}
                      height={40}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold leading-tight">
                      Rashid Mega Mart
                    </h3>
                    <p className="text-[10px] font-medium text-[#F7C928]">
                      Ghoghar, Rewa, MP
                    </p>
                  </div>
                </div>

                <div
                  className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-medium text-[#FAF7EF]/85"
                  onClick={(e) => e.stopPropagation()}
                >
                  <a
                    href="tel:+918962531603"
                    className="inline-flex items-center gap-1 transition hover:text-[#F7C928]"
                  >
                    <Phone size={12} />
                    +91 89625 31603
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Rashid+Mega+Mart+Ghoghar+Rewa+Madhya+Pradesh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition hover:text-[#F7C928]"
                  >
                    <MapPin size={12} />
                    Map
                    <ArrowUpRight size={11} />
                  </a>
                </div>

                <a
                  href="https://wa.me/918962531603"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-3 inline-flex h-9 w-fit items-center gap-1.5 rounded-xl bg-[#F7C928] px-3.5 text-[11px] font-extrabold text-[#202124] transition duration-300 hover:bg-[#FAF7EF]"
                >
                  <Image src="/Whatsapp-3d.svg" alt="" width={18} height={18} />
                  Chat on WhatsApp
                  <ArrowUpRight size={12} />
                </a>
              </div>

              <div className="absolute inset-0 flex h-full w-full [transform:rotateY(180deg)] flex-col justify-between rounded-2xl border border-[#800020]/20 bg-white/85 p-4 text-[#800020] shadow-[0_12px_32px_rgba(128,0,32,0.1)] backdrop-blur-xl [backface-visibility:hidden]">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#202124]/45">
                  01
                </span>
                <p className="text-2xl font-black tracking-[-0.04em] sm:text-3xl">
                  We are only one.
                </p>
                <span className="text-[10px] text-[#202124]/60">
                  Ghoghar, Rewa, MP
                </span>
              </div>
            </div>
          </div>

          {/* 2. Explore */}
          <div className="footer-smooth-card min-h-[205px] [perspective:1500px] lg:min-h-[255px]">
            <div
              role="button"
              tabIndex={0}
              aria-pressed={flipped.explore}
              onClick={() => toggleFlip("explore")}
              onKeyDown={(e) => handleKey(e, "explore")}
              ref={(el) => {
                cardRefs.current.explore = el;
              }}
              className="relative h-full w-full cursor-pointer [transform-style:preserve-3d]"
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#800020]/12 bg-white/75 p-3 shadow-[0_8px_24px_rgba(32,33,36,0.04)] backdrop-blur-md transition duration-300 hover:bg-white/95 [backface-visibility:hidden] sm:p-4">
                <div>
                  <div className="mb-2 flex items-center gap-1.5">
                    <ShoppingBag size={13} className="text-[#800020]" />
                    <h3 className="text-xs font-extrabold">Explore</h3>
                  </div>
                  <ul className="space-y-1.5" onClick={(e) => e.stopPropagation()}>
                    {storeLinks.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="flex items-center justify-between text-[11px] font-medium text-[#202124]/80 transition hover:text-[#800020]"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight size={11} className="opacity-45" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <span className="text-[9px] font-semibold text-[#202124]/35">02</span>
              </div>

              <div className="absolute inset-0 flex h-full w-full [transform:rotateY(180deg)] flex-col justify-between rounded-2xl border border-[#800020]/20 bg-[#FAF7EF]/95 p-3.5 text-[#800020] shadow-[0_12px_28px_rgba(128,0,32,0.08)] backdrop-blur-xl [backface-visibility:hidden]">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#202124]/45">
                  02
                </span>
                <p className="text-lg font-black leading-tight">We are only one.</p>
                <span className="text-[9px] text-[#202124]/55">Storefront</span>
              </div>
            </div>
          </div>

          {/* 3. Popular Kits */}
          <div className="footer-smooth-card min-h-[205px] [perspective:1500px] lg:min-h-[255px]">
            <div
              role="button"
              tabIndex={0}
              aria-pressed={flipped.kits}
              onClick={() => toggleFlip("kits")}
              onKeyDown={(e) => handleKey(e, "kits")}
              ref={(el) => {
                cardRefs.current.kits = el;
              }}
              className="relative h-full w-full cursor-pointer [transform-style:preserve-3d]"
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#168447]/15 bg-[#F3F9F5]/85 p-3 shadow-[0_8px_24px_rgba(22,132,71,0.05)] backdrop-blur-md transition duration-300 hover:bg-[#F3F9F5] [backface-visibility:hidden] sm:p-4">
                <div>
                  <div className="mb-2 flex items-center gap-1.5">
                    <ShoppingBag size={13} className="text-[#168447]" />
                    <h3 className="text-xs font-extrabold">Popular Kits</h3>
                  </div>
                  <ul className="space-y-1.5" onClick={(e) => e.stopPropagation()}>
                    {groceryKits.slice(0, 4).map((kit) => (
                      <li key={kit.id}>
                        <Link
                          href={`/kits/${kit.slug}`}
                          className="flex items-center justify-between gap-1 text-[11px] transition hover:text-[#800020]"
                        >
                          <span className="truncate font-semibold text-[#202124]">
                            {kit.name}
                          </span>
                          <span className="shrink-0 font-extrabold text-[#168447]">
                            ₹{kit.price.toLocaleString("en-IN")}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/kits"
                    onClick={(e) => e.stopPropagation()}
                    className="mt-2 inline-flex items-center gap-0.5 text-[10px] font-extrabold text-[#800020]"
                  >
                    View all <ArrowUpRight size={11} />
                  </Link>
                </div>
                <span className="text-[9px] font-semibold text-[#202124]/35">03</span>
              </div>

              <div className="absolute inset-0 flex h-full w-full [transform:rotateY(180deg)] flex-col justify-between rounded-2xl border border-[#168447]/20 bg-[#FAF7EF]/95 p-3.5 text-[#168447] shadow-[0_12px_28px_rgba(22,132,71,0.08)] backdrop-blur-xl [backface-visibility:hidden]">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#202124]/45">
                  03
                </span>
                <p className="text-lg font-black leading-tight">We are only one.</p>
                <span className="text-[9px] text-[#202124]/55">Grocery Kits</span>
              </div>
            </div>
          </div>

          {/* 4. Customer Care */}
          <div className="footer-smooth-card col-span-2 min-h-[145px] [perspective:1500px] lg:col-span-1 lg:min-h-[255px]">
            <div
              role="button"
              tabIndex={0}
              aria-pressed={flipped.care}
              onClick={() => toggleFlip("care")}
              onKeyDown={(e) => handleKey(e, "care")}
              ref={(el) => {
                cardRefs.current.care = el;
              }}
              className="relative h-full w-full cursor-pointer [transform-style:preserve-3d]"
            >
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#F7C928]/35 bg-[#FFFDF6]/85 p-3 shadow-[0_8px_24px_rgba(138,104,0,0.05)] backdrop-blur-md transition duration-300 hover:bg-[#FFFDF6] [backface-visibility:hidden] sm:p-4">
                <div>
                  <div className="mb-2 flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-[#168447]" />
                    <h3 className="text-xs font-extrabold">Customer Care</h3>
                  </div>
                  <div
                    className="grid grid-cols-2 gap-x-3 gap-y-1.5 lg:grid-cols-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {supportLinks.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="flex items-center justify-between text-[11px] font-medium text-[#202124]/80 transition hover:text-[#800020]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={11} className="opacity-45" />
                      </Link>
                    ))}
                  </div>
                </div>
                <span className="text-[9px] font-semibold text-[#202124]/35">04</span>
              </div>

              <div className="absolute inset-0 flex h-full w-full [transform:rotateY(180deg)] flex-col justify-between rounded-2xl border border-[#800020]/15 bg-white/90 p-3.5 text-[#202124] shadow-[0_12px_28px_rgba(32,33,36,0.08)] backdrop-blur-xl [backface-visibility:hidden]">
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#800020]">
                  04
                </span>
                <p className="text-lg font-black leading-tight">We are only one.</p>
                <span className="text-[9px] text-[#202124]/55">Direct Care</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="footer-smooth-card mt-2.5 grid grid-cols-3 divide-x divide-[#800020]/12 rounded-2xl border border-[#800020]/12 bg-white/75 shadow-[0_6px_20px_rgba(32,33,36,0.03)] backdrop-blur-md">
          <div className="flex items-center gap-1.5 px-2.5 py-2 sm:px-4">
            <Truck size={13} className="shrink-0 text-[#168447]" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[10px] font-extrabold sm:text-[11px]">
                Free Delivery
              </p>
              <p className="truncate text-[9px] text-[#202124]/60">Up to 5 KM</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-2 sm:px-4">
            <CreditCard size={13} className="shrink-0 text-[#8A6800]" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[10px] font-extrabold sm:text-[11px]">
                COD &amp; UPI
              </p>
              <p className="truncate text-[9px] text-[#202124]/60">On delivery</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-2.5 py-2 sm:px-4">
            <ShieldCheck size={13} className="shrink-0 text-[#800020]" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[10px] font-extrabold sm:text-[11px]">
                Confirmation
              </p>
              <p className="truncate text-[9px] text-[#202124]/60">By owner</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-smooth-card mt-2.5 flex items-center justify-between gap-2 rounded-2xl border border-[#800020]/12 bg-white/80 px-3 py-2 shadow-[0_6px_20px_rgba(32,33,36,0.03)] backdrop-blur-md sm:px-4">
          <p className="text-[10px] font-medium text-[#202124]/70">
            © {new Date().getFullYear()} Rashid Mega Mart
          </p>
          <div className="flex items-center gap-1.5">
            <Image
              src="/Noor/Stamp.png"
              alt="Al Noor Technologies"
              width={22}
              height={22}
              className="h-5 w-5 object-contain"
            />
            <span className="text-[10px] font-extrabold text-[#202124]">
              Al Noor Technologies
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}