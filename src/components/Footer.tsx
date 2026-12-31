"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { groceryKits } from "@/data/kits";

gsap.registerPlugin(ScrollTrigger);

const explore = [
  { label: "Home", href: "/" },
  { label: "All Kits", href: "/kits" },
  { label: "Offers", href: "/offer" },
    { label: "Book", href: "/book" },
  { label: "Cart", href: "/cart" },
  { label: "More", href: "/more" },
];

const support = [
  { label: "Contact", href: "/contact" },
  { label: "Delivery Policy", href: "/delivery-policy" },
  { label: "Returns & Refunds", href: "/returns-refunds" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "FAQs", href: "/more" },
  { label: "Developer", href: "/developer" },
];

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Rashid+Mega+Mart+Ghoghar+Rewa+Madhya+Pradesh";

const WHATSAPP_URL =
  "https://wa.me/918962531603?text=Hi%20Rashid%20Mega%20Mart%2C%20I%20would%20like%20to%20place%20an%20order.";

const linkClass =
  "group inline-flex min-h-6 items-center gap-1 py-0.5 text-[12.5px] font-medium leading-tight text-[#202124]/80 transition-colors duration-200 hover:text-[#800020] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020]";

const headingClass =
  "mb-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#168447]";

function Column({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title} className="footer-reveal min-w-0">
      <h3 className={headingClass}>{title}</h3>
      <ul className="space-y-0">
        {items.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className={linkClass}>
              <span className="truncate border-b border-transparent transition-colors duration-200 group-hover:border-[#800020]/50">
                {item.label}
              </span>
              <ArrowUpRight
                size={11}
                aria-hidden="true"
                className="shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".footer-reveal", {
          y: 12,
          opacity: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: footer,
            start: "top 95%",
            once: true,
          },
        });
      }, footer);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="border-t-4 border-[#F7C928] bg-[#FAF7EF] pb-16 text-[#202124] md:pb-4"
    >
      <div className="mx-auto w-full max-w-xl px-4 pt-5 sm:px-6 sm:pt-7 lg:max-w-6xl lg:pt-8">
        {/* Compact Brand Lockup */}
        <div className="footer-reveal">
          <Image
            src="/images/logo.png"
            alt="Rashid Mega Mart logo"
            width={56}
            height={56}
            className="mb-2 size-11 object-contain sm:size-12 lg:size-14"
          />
          <h2 className="font-black uppercase leading-[0.88] tracking-[-0.055em] text-[#800020] text-[clamp(2rem,5.4vw,6.25rem)]">
            Rashid <span className="block text-[#168447]">Mega Mart</span>
          </h2>
          <p className="mt-1.5 font-serif text-[15px] italic text-[#800020] sm:text-lg lg:text-xl">
            <span className="bg-[linear-gradient(transparent_62%,#F7C928_62%)] px-1">
              We are only one.
            </span>
          </p>
        </div>

        {/* Aspect-Locked Grid */}
        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[#800020]/15 pt-4 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <address className="footer-reveal col-span-2 flex min-w-0 flex-col items-start gap-0.5 not-italic sm:col-span-1">
            <h3 className={headingClass}>Visit / Call</h3>
            <a
              href="tel:+918962531603"
              className={`${linkClass} font-semibold text-[#202124]`}
            >
              +91 89625 31603
            </a>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              <span>Ghoghar, Rewa, MP</span>
              <ArrowUpRight size={11} aria-hidden="true" />
            </a>

            {/* Real 3D Tactile WhatsApp Button */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative mt-2 inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#4a0012] bg-gradient-to-b from-[#a30b31] via-[#800020] to-[#5e0017] px-3.5 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#FAF7EF] shadow-[0_4px_0_#3f000f,0_8px_16px_rgba(128,0,32,0.26),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_0_#3f000f,0_12px_20px_rgba(128,0,32,0.32),inset_0_1px_0_rgba(255,255,255,0.35)] active:translate-y-[3px] active:shadow-[0_1px_0_#3f000f,0_3px_6px_rgba(128,0,32,0.24),inset_0_1px_0_rgba(255,255,255,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020]"
            >
              <Image
                src="/Whatsapp-3d.svg"
                alt=""
                width={17}
                height={17}
                className="shrink-0 drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)] transition-transform duration-150 group-hover:scale-110"
              />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight
                size={12}
                aria-hidden="true"
                className="text-[#F7C928] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </address>

          <Column title="Explore" items={explore} />
          <Column title="Support" items={support} />

          {/* Popular Kits on large screens */}
          <div className="hidden lg:block">
            <Column
              title="Popular Kits"
              items={groceryKits.slice(0, 4).map((kit) => ({
                label: `${kit.name} · ₹${kit.price.toLocaleString("en-IN")}`,
                href: `/kits/${kit.slug}`,
              }))}
            />
          </div>
        </div>

        {/* Trust Bar */}
        <p className="footer-reveal mt-4 border-t border-[#800020]/15 pt-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#168447]">
          Free delivery up to 5 KM · COD &amp; UPI on delivery · Owner confirmation
        </p>

        {/* Bottom Colophon with Original Al Noor Stamp Logo */}
        <div className="footer-reveal mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#800020]/15 pt-2 text-[11px]">
          <p className="font-medium text-[#202124]/70">
            © {new Date().getFullYear()} Rashid Mega Mart
          </p>

          <Link
            href="/developer"
            className="group inline-flex min-h-8 items-center gap-1.5 font-bold uppercase tracking-[0.09em] text-[#202124] transition-colors hover:text-[#800020] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020]"
          >
            <Image
              src="/images/logo.png"
              alt="Rashid Mega Mart logo"
              width={22}
              height={22}
              className="size-5 shrink-0 object-contain"
            />
            <span className="h-4 w-px bg-[#202124]/20" />
            <Image
              src="/Noor/Stamp.png"
              alt="Al Noor Technologies logo"
              width={22}
              height={22}
              className="size-5 shrink-0 object-contain"
            />
            <span>Al Noor Technologies</span>
            <ArrowUpRight
              size={12}
              aria-hidden="true"
              className="text-[#800020] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
}