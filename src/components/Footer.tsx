import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, ArrowUpRight, ShoppingBag } from "lucide-react";

const WHATSAPP_NUMBER = "918962531603";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const STORE_MAP_URL = "https://maps.app.goo.gl/peGoceS36ZfBqKsdA";

// Replace with your exact Google Maps Embed URL (Share -> Embed a map -> src)
const STORE_MAP_EMBED_URL =
  "https://www.google.com/maps?q=Rashid+Mega+Mart&output=embed";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Grocery Kits", href: "/kits" },
  { label: "My Cart", href: "/cart" },
];

const policyLinks = [
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms-and-conditions" },
  { label: "Returns", href: "/returns-refunds" },
  { label: "Delivery", href: "/delivery-policy" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#800020]/12 bg-[#FAF7EF] text-[#202124]">
      {/* Top accent bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#800020] via-[#F7C928] to-[#800020]" />

      <div className="mx-auto max-w-7xl px-4 pb-5 pt-6 sm:px-6 sm:pb-7 sm:pt-10">
        {/* Main Grid: compact on mobile, balanced 12-col editorial layout on desktop */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-4">
            <div className="flex w-full items-center justify-between gap-3 sm:flex-col sm:items-start sm:justify-start">
              <Link href="/" aria-label="Rashid Mega Mart Home" className="shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Rashid Mega Mart"
                  width={240}
                  height={90}
                  className="h-auto w-[118px] object-contain sm:w-[162px]"
                />
              </Link>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F7C928]/50 bg-[#FAF0C8]/80 px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#800020]">
                <ShoppingBag size={12} className="shrink-0" />
                KIT PARTNER
              </span>
            </div>

            <h2 className="mt-2.5 text-base font-black leading-snug tracking-tight text-[#800020] sm:mt-3.5 sm:text-xl">
              Grocery Kits Made{" "}
              <span className="text-[#806000]">Simple &amp; Fresh.</span>
            </h2>

            <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-[#686868] sm:text-sm">
              Thoughtfully packed everyday kits with fast neighbourhood ordering.
            </p>
          </div>

          {/* Links Columns */}
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-[#800020]/10 bg-white/60 p-3.5 text-left sm:border-0 sm:bg-transparent sm:p-0 lg:col-span-3">
            <div>
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#800020]">
                Explore
              </h3>
              <ul className="mt-2.5 space-y-1.5 sm:space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center text-xs font-medium text-[#4A4B4F] transition-colors hover:text-[#800020] sm:text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#800020]">
                Policies
              </h3>
              <ul className="mt-2.5 space-y-1.5 sm:space-y-2.5">
                {policyLinks.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-flex items-center text-xs font-medium text-[#4A4B4F] transition-colors hover:text-[#800020] sm:text-sm"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#168447] transition-colors hover:text-[#800020] sm:text-sm"
                  >
                    Support
                    <ArrowUpRight size={13} />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Real Map + Contact Column */}
          <div className="overflow-hidden rounded-2xl border border-[#800020]/12 bg-[#FAF0C8]/45 shadow-sm sm:col-span-2 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 border-b border-[#800020]/10 px-3.5 py-2.5">
              <div className="flex items-center gap-2 text-left">
                <span className="flex size-7 items-center justify-center rounded-lg bg-[#800020] text-white">
                  <MapPin size={14} />
                </span>
                <div>
                  <h3 className="text-xs font-extrabold tracking-wide text-[#800020]">
                    Visit Our Store
                  </h3>
                  <p className="text-[10px] text-[#686868]">
                    Interactive live map &amp; directions
                  </p>
                </div>
              </div>

              <a
                href={STORE_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-[#800020]/15 bg-white px-2.5 py-1 text-[11px] font-bold text-[#800020] transition hover:bg-[#800020] hover:text-white"
              >
                Directions
                <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="relative h-[132px] w-full bg-[#EAE4D3] sm:h-[156px]">
              <iframe
                title="Rashid Mega Mart Location Map"
                src={STORE_MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-[#202124] transition hover:text-[#168447]"
              >
                <Phone size={13} className="text-[#800020]" />
                +91 89625 31603
              </a>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#806000]">
                Call or WhatsApp
              </span>
            </div>
          </div>
        </div>

        {/* Compact WhatsApp CTA Strip */}
        <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-2xl bg-[#800020] px-4 py-3.5 text-center shadow-[0_10px_24px_rgba(128,0,32,0.14)] sm:mt-7 sm:flex-row sm:px-6 sm:py-4 sm:text-left">
          <div>
            <h3 className="text-sm font-extrabold text-white sm:text-base">
              Need help with your grocery kit?
            </h3>
            <p className="text-[11px] text-white/80 sm:text-xs">
              Instant ordering &amp; support from our team on WhatsApp.
            </p>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-white px-4 text-xs font-extrabold text-[#800020] transition hover:bg-[#FAF0C8] active:scale-[0.98] sm:h-11 sm:w-auto sm:px-5 sm:text-sm"
          >
            <Image
              src="/Whatsapp-3d.svg"
              alt=""
              width={20}
              height={20}
              unoptimized
              className="size-5 object-contain"
            />
            Chat With Us
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="mt-4 flex flex-col items-center justify-between gap-2 border-t border-[#800020]/10 pt-3.5 text-center sm:mt-6 sm:flex-row sm:pt-4 sm:text-left">
          <p className="text-[11px] text-[#686868]">
            © {new Date().getFullYear()} Rashid Mega Mart. All rights reserved.
          </p>
          <p className="text-[11px] font-bold tracking-tight text-[#800020]">
            Proudly Made &amp; Distributed By{" "}
            <span className="text-[#806000]">Noor Technologies</span>
          </p>
        </div>
      </div>
    </footer>
  );
}