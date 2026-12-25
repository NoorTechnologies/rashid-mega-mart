
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  Search,
  ShoppingCart,
  ShieldCheck,
  House,
  Package,
  Phone,
  Menu,
  X,
  Info,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

const navigation = [
  { label: "Home", href: "/", icon: House },
  { label: "Kits", href: "/kits", icon: Package },
  { label: "Cart", href: "/cart", icon: ShoppingCart },
  { label: "Contact", href: "/contact", icon: Phone },
  { label: "More", href: "/more", icon: Menu },
];

export default function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const hiddenRef = useRef(false);
  const scrollFrame = useRef<number | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { itemCount } = useCart();

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    lastScrollY.current = window.scrollY;

    gsap.set(header, {
      yPercent: 0,
      autoAlpha: 1,
      force3D: true,
    });

    const showHeader = () => {
      if (!hiddenRef.current) return;
      hiddenRef.current = false;
      gsap.killTweensOf(header);
      gsap.to(header, {
        yPercent: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: "power4.out",
        overwrite: true,
      });
    };

    const hideHeader = () => {
      if (hiddenRef.current) return;
      hiddenRef.current = true;
      setMenuOpen(false);
      setSearchOpen(false);
      gsap.killTweensOf(header);
      gsap.to(header, {
        yPercent: -105,
        autoAlpha: 0,
        duration: 0.65,
        ease: "power3.inOut",
        overwrite: true,
      });
    };

    const handleScroll = () => {
      if (scrollFrame.current !== null) return;

      scrollFrame.current = window.requestAnimationFrame(() => {
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - lastScrollY.current;

        if (currentY <= 40) {
          showHeader();
        } else if (delta > 7) {
          hideHeader();
        } else if (delta < -7) {
          showHeader();
        }

        lastScrollY.current = currentY;
        scrollFrame.current = null;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (scrollFrame.current !== null) {
        window.cancelAnimationFrame(scrollFrame.current);
      }

      gsap.killTweensOf(header);
    };
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed inset-x-0 top-0 z-50 border-b border-[#E9E2D5]/80 bg-[#FAF7EF]/95 backdrop-blur-xl"
        style={{
          willChange: "transform, opacity",
          backfaceVisibility: "hidden",
        }}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-14 items-center justify-between gap-3">
            <Link href="/" className="flex shrink-0 items-center gap-2">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart"
                width={44}
                height={44}
                priority
                className="h-10 w-10 object-contain"
              />

              <div className="leading-tight">
                <span className="block text-sm font-extrabold text-[#202124] sm:text-base">
                  Rashid Mega Mart
                </span>
                <span className="text-[10px] text-[#686868]">
                  Everyday essentials
                </span>
              </div>
            </Link>

            <div className="hidden max-w-md flex-1 md:block">
              <div className="flex items-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4 py-2.5 transition-colors focus-within:border-[#168447]">
                <Search size={18} className="shrink-0 text-[#686868]" />
                <input
                  type="search"
                  placeholder="Search groceries, kits..."
                  className="w-full bg-transparent text-sm text-[#202124] outline-none placeholder:text-[#999]"
                />
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-label="Search"
                aria-expanded={searchOpen}
                onClick={() => {
                  setSearchOpen((previous) => !previous);
                  setMenuOpen(false);
                }}
                className="rounded-full p-2.5 text-[#202124] transition-colors hover:bg-white md:hidden"
              >
                {searchOpen ? <X size={21} /> : <Search size={21} />}
              </button>

              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                onClick={() => {
                  setMenuOpen((previous) => !previous);
                  setSearchOpen(false);
                }}
                className="rounded-full p-2.5 text-[#202124] transition-colors hover:bg-white"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="pb-3 md:hidden">
              <div className="flex items-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-3 py-3 focus-within:border-[#168447]">
                <Search size={18} className="text-[#686868]" />
                <input
                  type="search"
                  autoFocus
                  placeholder="Search groceries, kits..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-[#999]"
                />
              </div>
            </div>
          )}

          {/* HAMBURGER MENU */}
          {menuOpen && (
            <div className="border-t border-[#E9E2D5] py-3">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm text-[#202124] transition-colors hover:bg-white"
              >
                Contact us
              </Link>

              {/* ABOUT RASHID MEGA MART */}
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-[#168447] transition-colors hover:bg-white"
              >
                <Info size={17} />
                About Rashid Mega Mart
              </Link>

              <Link
                href="/delivery-policy"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm text-[#202124] transition-colors hover:bg-white"
              >
                Delivery policy
              </Link>

              <Link
                href="/terms-and-conditions"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm text-[#202124] transition-colors hover:bg-white"
              >
                Terms &amp; conditions
              </Link>

              <Link
                href="/admin/login"
                onClick={() => setMenuOpen(false)}
                className="mt-1 flex items-center gap-2 rounded-lg border border-[#E9D9B8] bg-[#FFF8E8] px-3 py-3 text-sm font-bold text-[#800020] transition-colors hover:bg-[#F7EACB]"
              >
                <ShieldCheck size={17} />
                Admin Login
              </Link>
            </div>
          )}
        </div>
      </header>

      <div className="h-14" />

      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E9E2D5] bg-[#FAF7EF]/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-lg md:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {navigation.map(({ label, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              aria-label={
                label === "Cart"
                  ? `Cart, ${itemCount} items`
                  : label
              }
              className="relative flex flex-col items-center gap-1 py-1.5 text-[#686868] transition-colors hover:text-[#168447]"
            >
              <Icon
                size={21}
                strokeWidth={label === "Home" ? 2.5 : 2}
                className={label === "Home" ? "text-[#168447]" : ""}
              />

              {label === "Cart" && itemCount > 0 && (
                <span className="absolute left-1/2 top-0 ml-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#800020] px-1 text-[9px] font-bold text-white">
                  {itemCount}
                </span>
              )}

              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
