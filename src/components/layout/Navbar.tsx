"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  ShoppingCart,
  ShieldCheck,
  House,
  Package,
  Phone,
  Menu,
  X,
  Tag,
  ArrowUpRight,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const navigation = [
  { label: "Home", href: "/", icon: House },
  { label: "Kits", href: "/kits", icon: Package },
  { label: "Cart", href: "/cart", icon: ShoppingCart },
  { label: "Offer", href: "/offer", icon: Tag },
  { label: "More", href: "/more", icon: Menu },
];

export default function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const hiddenRef = useRef(false);
  const scrollFrame = useRef<number | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lastScrollY.current = window.scrollY;

    gsap.set(header, { yPercent: 0, autoAlpha: 1, force3D: true });

    const showHeader = () => {
      if (!hiddenRef.current) return;
      hiddenRef.current = false;
      if (reducedMotion) {
        gsap.set(header, { yPercent: 0, autoAlpha: 1 });
        return;
      }
      gsap.to(header, {
        yPercent: 0,
        autoAlpha: 1,
        duration: 0.38,
        ease: "power3.out",
        overwrite: true,
      });
    };

    const hideHeader = () => {
      if (hiddenRef.current || menuOpen) return;
      hiddenRef.current = true;
      if (reducedMotion) {
        gsap.set(header, { yPercent: -100, autoAlpha: 0 });
        return;
      }
      gsap.to(header, {
        yPercent: -102,
        autoAlpha: 0,
        duration: 0.3,
        ease: "power2.inOut",
        overwrite: true,
      });
    };

    const onScroll = () => {
      if (scrollFrame.current !== null) return;
      scrollFrame.current = window.requestAnimationFrame(() => {
        const y = Math.max(0, window.scrollY);
        const delta = y - lastScrollY.current;
        setScrolled(y > 16);

        if (y <= 48) {
          showHeader();
        } else if (delta > 10) {
          hideHeader();
        } else if (delta < -10) {
          showHeader();
        }

        lastScrollY.current = y;
        scrollFrame.current = null;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current);
      gsap.killTweensOf(header);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? "border-b border-[#202124]/12 bg-[#FAF7EF]/92 shadow-[0_6px_24px_-12px_rgba(32,33,36,0.18)]"
            : "border-b border-[#E9E2D5]/70 bg-[#FAF7EF]/85"
        } backdrop-blur-xl`}
        style={{ willChange: "transform, opacity", backfaceVisibility: "hidden" }}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-14 items-center justify-between gap-3">
            <Link href="/" className="group flex shrink-0 items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E9E2D5] bg-white transition-transform duration-300 group-hover:-translate-y-0.5">
                <Image
                  src="/images/logo.png"
                  alt="Rashid Mega Mart"
                  width={36}
                  height={36}
                  priority
                  className="h-8 w-8 object-contain"
                />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-extrabold tracking-tight text-[#202124] sm:text-base">
                  Rashid Mega Mart
                </span>
                <span className="block text-[10px] font-medium tracking-wide text-[#5f6368]">
                  Ghoghar · Dry staples &amp; kits
                </span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              {[
                { label: "Kits", href: "/kits" },
                { label: "Offer", href: "/offer" },
                { label: "Cart", href: "/cart" },
              ].map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#202124] text-[#FAF7EF]"
                        : "text-[#202124]/80 hover:bg-white hover:text-[#202124]"
                    }`}
                  >
                    {item.label}
                    {item.href === "/cart" && itemCount > 0 ? ` (${itemCount})` : ""}
                  </Link>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <Link
                href="/contact"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#202124]/15 bg-white px-3.5 text-xs font-bold text-[#202124] transition-all hover:border-[#800020] hover:text-[#800020]"
              >
                <Phone size={14} strokeWidth={2.2} />
                <span>Contact</span>
              </Link>

              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-[#202124] transition-colors hover:border-[#E9E2D5] hover:bg-white"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {menuOpen && (
            <div className="border-t border-[#E9E2D5] py-3">
              <div className="grid gap-1 sm:grid-cols-2">
                {[
                  { label: "Contact us", href: "/contact" },
                  { label: "Delivery policy", href: "/delivery-policy" },
                  { label: "Terms & conditions", href: "/terms-and-conditions" },
                  { label: "Privacy policy", href: "/privacy-policy" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#202124] transition-colors hover:bg-white"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={15} className="text-[#5f6368]" />
                  </Link>
                ))}
              </div>

              <Link
                href="/admin/login"
                className="mt-2 flex items-center justify-between rounded-xl border border-[#E9D9B8] bg-[#FFF8E8] px-3.5 py-2.5 text-sm font-bold text-[#800020] transition-colors hover:bg-[#F7EACB]"
              >
                <span className="flex items-center gap-2">
                  <ShieldCheck size={17} />
                  Admin Login
                </span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          )}
        </div>
      </header>

      <div className="h-14" />

      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E9E2D5] bg-[#FAF7EF]/95 px-2 pb-[env(safe-area-inset-bottom)] pt-1.5 backdrop-blur-xl md:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 gap-1">
          {navigation.map(({ label, href, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={label}
                href={href}
                aria-label={label === "Cart" ? `Cart, ${itemCount} items` : label}
                className={`relative flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl py-1 transition-colors ${
                  active ? "text-[#168447]" : "text-[#5f6368] hover:text-[#202124]"
                }`}
              >
                <span className="relative">
                  <Icon size={20} strokeWidth={active ? 2.5 : 1.9} />
                  {label === "Cart" && itemCount > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#800020] px-1 text-[9px] font-bold tabular-nums text-white">
                      {itemCount}
                    </span>
                  )}
                </span>
                <span className={`text-[10px] ${active ? "font-bold" : "font-medium"}`}>
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
