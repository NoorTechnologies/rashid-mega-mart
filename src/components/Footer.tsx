import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";

const WHATSAPP_NUMBER = "918962531603";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const STORE_MAP_URL = "https://maps.app.goo.gl/peGoceS36ZfBqKsdA";
const STORE_MAP_EMBED_URL =
  "https://maps.google.com/maps?q=24.5362,81.3036+(Rashid+Mega+Mart,+Ghoghar,+Rewa)&t=&z=16&ie=UTF8&iwloc=&output=embed";

const sitemapGroups = [
  {
    title: "Store",
    links: [
      { label: "Home", href: "/" },
      { label: "Cart", href: "/cart" },
      { label: "Checkout", href: "/checkout" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Kits",
    links: [
      { label: "All Kits", href: "/kits" },
      { label: "₹549", href: "/kits/kit-549" },
      { label: "₹559", href: "/kits/kit-559" },
      { label: "₹8,099", href: "/kits/kit-8099" },
    ],
  },
  {
    title: "Rewards",
    links: [
      { label: "Offers", href: "/offer" },
      { label: "Refer", href: "/offer#refer" },
      { label: "Loyalty", href: "/offer#loyalty" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy", href: "/privacy-policy" },
      { label: "Terms", href: "/terms-and-conditions" },
      { label: "Returns", href: "/returns-refunds" },
      { label: "Delivery", href: "/delivery-policy" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "More Hub", href: "/more" },
      { label: "Admin", href: "/admin" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-[#202124]/10 bg-[#FAF7EF] pb-24 text-center text-[#202124] md:pb-8">
      <div className="h-[2px] w-full bg-gradient-to-r from-[#800020]/65 via-[#E6C65B] to-[#168447]/65" />

      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-3.5 px-4 pt-5 sm:gap-4 sm:pt-6">
        <div className="flex w-full flex-col items-center justify-center gap-1">
          <Link
            href="/"
            aria-label="Rashid Mega Mart Home"
            className="mx-auto inline-flex items-center justify-center"
          >
            <Image
              src="/images/logo.png"
              alt="Rashid Mega Mart"
              width={360}
              height={132}
              className="mx-auto h-24 w-auto object-contain sm:h-28"
            />
          </Link>
          <p className="text-[11px] font-medium tracking-tight text-[#5E5A54]">
            Grocery Kits Made{" "}
            <span className="font-serif italic font-semibold text-[#800020]">
              Simple &amp; Fresh
            </span>{" "}
            · Ghoghar, Rewa
          </p>
        </div>

        <nav
          aria-label="Store sitemap"
          className="grid w-full grid-cols-2 gap-3 rounded-2xl border border-[#202124]/10 bg-white/85 px-4 py-3 text-left shadow-[0_8px_24px_-18px_rgba(32,24,14,0.2)] sm:grid-cols-3 lg:grid-cols-5 lg:gap-4"
        >
          {sitemapGroups.map((group) => (
            <div key={group.title} className="space-y-1">
              <h3 className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#800020]">
                {group.title}
              </h3>
              <ul className="space-y-0.5">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[11px] font-medium text-[#4A4B4F] transition-colors hover:text-[#800020]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#202124]/12 bg-white shadow-[0_8px_24px_-18px_rgba(32,24,14,0.2)]">
          <div className="relative h-[126px] w-full bg-[#EAE4D3] sm:h-[140px]">
            <iframe
              title="Rashid Mega Mart, Ghoghar, Rewa Map"
              src={STORE_MAP_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 border-t border-[#202124]/10 bg-[#FAF7EF]/75 px-3 py-1.5 text-[11px]">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#202124] hover:text-[#168447]"
            >
              <Phone size={12} className="text-[#800020]" />
              +91 89625 31603
            </a>
            <span className="text-[#202124]/25">•</span>
            <a
              href={STORE_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[#800020] hover:underline"
            >
              <MapPin size={12} />
              Directions
              <ArrowUpRight size={11} />
            </a>
          </div>
        </div>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#800020] px-5 text-xs font-extrabold text-[#FAF7EF] shadow-[0_10px_22px_-12px_rgba(128,0,32,0.45)] transition hover:bg-[#660019] active:scale-[0.98]"
        >
          <Image
            src="/Whatsapp-3d.svg"
            alt=""
            width={18}
            height={18}
            unoptimized
            className="size-4 object-contain"
          />
          <span>Chat on WhatsApp</span>
        </a>

        <div className="space-y-0.5 border-t border-[#202124]/10 pt-2.5 text-[10px]">
          <p className="text-[#686868]">
            © {new Date().getFullYear()} Rashid Mega Mart. All rights reserved.
          </p>
          <p className="font-bold text-[#800020]">
            Made &amp; Distributed By{" "}
            <span className="text-[#806000]">Noor Technologies</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
