"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import {
  ArrowUpRight,
  Gift,
  Home,
  LayoutGrid,
  Package,
  Phone,
  Search,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export interface KitItem {
  slug: string;
  name: string;
  price?: number;
  mrp?: number;
  savings?: number;
  subtitle?: string;
}

export default function Navbar({ kits = [] }: { kits?: KitItem[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const { items } = useCart();

  const cartCount = useMemo(
    () => items.reduce((sum, item) => sum + (item.quantity || 1), 0),
    [items]
  );

  const [searchOpen, setSearchOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);

  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
// Saari kits dikhao (no slice limit)
  const filteredKits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return kits;
    return kits.filter(
      (k) =>
        k.name.toLowerCase().includes(q) ||
        k.slug.toLowerCase().includes(q) ||
        (k.subtitle && k.subtitle.toLowerCase().includes(q)) ||
        (typeof k.price === "number" && String(k.price).includes(q))
    );
  }, [kits, query]);

  // Hide navbar while scrolling down; reveal while scrolling up.
useEffect(() => {
  let lastScrollY = window.scrollY;

  const onScroll = () => {
    const currentScrollY = window.scrollY;
    const difference = currentScrollY - lastScrollY;

    setScrolled(currentScrollY > 10);

    if (currentScrollY <= 20) {
      setNavVisible(true);
      lastScrollY = currentScrollY;
      return;
    }

    if (difference > 1) {
      setNavVisible(false);
      lastScrollY = currentScrollY;
    } else if (difference < -1) {
      setNavVisible(true);
      lastScrollY = currentScrollY;
    }
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}, []);

  // Keyboard shortcuts: Cmd/Ctrl+K and Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMoreOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMoreOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Full-screen Apple-style Search overlay animation
  useEffect(() => {
    if (!searchOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);

    const ctx = gsap.context(() => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.24, ease: "power2.out" }
        );
        gsap.fromTo(
          panelRef.current,
          { y: -18, opacity: 0, scale: 0.99 },
          { y: 0, opacity: 1, scale: 1, duration: 0.34, ease: "power3.out" }
        );
        gsap.fromTo(
          ".rmm-search-item",
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.26,
            stagger: 0.03,
            delay: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      });
    });

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [searchOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    router.push(trimmed ? `/kits?q=${encodeURIComponent(trimmed)}` : "/kits");
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/kits", label: "Kits" },
    { href: "/offer", label: "Offer" },
  ];

  return (
    <>
      {/* TOP FIXED NAVBAR (Scroll pe upar hi rahega) */}
      <header className={`fixed inset-x-0 top-0 z-50 px-2.5 pt-2 sm:px-6 sm:pt-3 transition-transform duration-300 ease-out ${navVisible ? "translate-y-0" : "-translate-y-[calc(100%+1rem)] pointer-events-none"}`}>
        <div
          className={`relative mx-auto flex h-12 max-w-6xl items-center justify-between gap-2 rounded-full border px-2 transition-all duration-300 sm:h-14 sm:px-4 ${
            scrolled
              ? "border-white/75 bg-transparent shadow-none"
              : "border-white/55 bg-transparent shadow-none"
          } backdrop-saturate-[190%]`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
          />

          {/* Logo */}
          <Link
            href="/"
            aria-label="Rashid Mega Mart Home"
            className="flex shrink-0 items-center rounded-full px-1 py-0.5 transition hover:bg-transparent/35"
          >
            <Image
              src="/images/logo.png"
              alt="Rashid Mega Mart"
              width={120}
              height={40}
              className="h-7 w-auto object-contain sm:h-9"
            />
          </Link>

          {/* Desktop Links */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-transparent text-[#FAF7EF]"
                      : "text-[#202124]/80 hover:bg-transparent/45 hover:text-[#800020]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile-First Search Trigger */}
          <button
            type="button"
            onClick={() => {
              setMoreOpen(false);
              setSearchOpen(true);
            }}
            aria-label="Search all grocery kits"
            className="flex h-8 min-w-0 flex-1 items-center justify-between gap-2 rounded-full border border-white/65 bg-transparent/45 px-3 text-left text-xs text-[#202124]/75 bg-transparent transition active:scale-[0.98] sm:h-9 sm:max-w-[240px]"
          >
            <span className="flex min-w-0 items-center gap-1.5 truncate">
              <Search className="size-3.5 shrink-0 text-[#800020]" />
              <span className="truncate font-medium">Search kits...</span>
            </span>
            <kbd className="hidden rounded border border-black/10 bg-transparent/60 px-1.5 py-0.5 font-mono text-[10px] text-[#202124]/60 sm:inline">
              ⌘K
            </kbd>
          </button>

          {/* Right Actions: MORE (UP) + CART */}
          <div className="relative flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => { setMoreOpen(false); router.push("/more"); }}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className="hidden md:inline-flex h-8 items-center gap-1 rounded-full border border-white/65 bg-transparent/45 px-2.5 text-[11px] font-bold text-[#800020] bg-transparent transition active:scale-95 sm:h-9 sm:px-3 sm:text-xs"
            >
              <LayoutGrid className="size-3.5" />
              <span className="hidden xs:inline sm:inline">More</span>
            </button>

            <Link
              href="/cart"
              aria-label={`Cart (${cartCount})`}
              className="inline-flex h-8 items-center gap-1 rounded-full bg-transparent px-1.5 text-xs font-extrabold text-[#111827] shadow-none transition active:scale-95 sm:h-9 sm:px-3"
            >
              <svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#111827"
  strokeWidth="2.4"
  strokeLinecap="round"
  strokeLinejoin="round"
  aria-hidden="true"
  className="rmm-steel-cart-icon h-5 w-5 shrink-0 text-[#111827]"
>
  <path d="M16 5h6" />
  <path d="M19 2v6" />
  <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
  <path d="M4.564 5H12" />
  <path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.172-1.041" />
  <circle cx="18" cy="20" r="2" />
  <circle cx="8" cy="20" r="2" />
</svg>
              <span className="font-mono text-[11px] leading-none">{cartCount}</span>
            </Link>

            {moreOpen && (
              <div className="fixed bottom-[76px] right-3 z-[80] w-52 overflow-hidden rounded-2xl border border-black/10 bg-[#FFFDF8] py-2 shadow-xl md:absolute md:bottom-auto md:right-0 md:top-full md:mt-2 md:w-48">
                <Link
                  href="/more"
                  onClick={() => setMoreOpen(false)}
                  className="block px-3.5 py-2 text-xs font-semibold text-[#111827] hover:bg-black/5"
                >
                  More Options
                </Link>
                <Link
                  href="/offer"
                  onClick={() => setMoreOpen(false)}
                  className="block px-3.5 py-2 text-xs font-semibold text-[#111827] hover:bg-black/5"
                >
                  Offers
                </Link>
                <Link
                  href="/delivery-policy"
                  onClick={() => setMoreOpen(false)}
                  className="block px-3.5 py-2 text-xs font-semibold text-[#111827] hover:bg-black/5"
                >
                  Delivery Policy
                </Link>
                <Link
                  href="/returns-refunds"
                  onClick={() => setMoreOpen(false)}
                  className="block px-3.5 py-2 text-xs font-semibold text-[#111827] hover:bg-black/5"
                >
                  Returns & Refunds
                </Link>
                <Link
                  href="/more"
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold text-[#111827] hover:bg-black/5"
                >
                  <span>More Hub</span>
                  <ArrowUpRight className="size-3.5 text-[#800020]" />
                </Link>
                <Link
                  href="/offer"
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold text-[#202124] hover:bg-transparent/70"
                >
                  <span>Offers & Rewards</span>
                  <Gift className="size-3.5 text-[#168447]" />
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMoreOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold text-[#202124] hover:bg-transparent/70"
                >
                  <span>Contact Us</span>
                  <Phone className="size-3.5 text-[#800020]" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE BOTTOM GLASS DOCK (Contact neeche) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-3 left-1/2 z-50 flex w-[min(94vw,430px)] -translate-x-1/2 items-end justify-between rounded-[26px] border border-white/75 bg-white/75 px-2 py-1.5 shadow-[0_10px_28px_rgba(30,27,24,0.10)] backdrop-blur-xl backdrop-saturate-[180%] md:hidden"
      >
        <Link
          href="/"
          className={`flex h-11 flex-1 flex-col items-center justify-center rounded-2xl text-[10px] font-bold transition ${
            pathname === "/" ? "bg-transparent text-[#800020]" : "text-[#202124]/75"
          }`}
        >
          <Home className="size-4" />
          <span className="mt-0.5">Home</span>
        </Link>

        <Link
          href="/kits"
          className={`flex h-11 flex-1 flex-col items-center justify-center rounded-2xl text-[10px] font-bold transition ${
            pathname?.startsWith("/kits") ? "bg-transparent text-[#800020]" : "text-[#202124]/75"
          }`}
        >
          <Package className="size-4" />
          <span className="mt-0.5">Kits</span>
        </Link>

        <Link
          href="/cart"
          aria-label={`Cart (${cartCount})`}
          className="relative flex h-11 w-11 shrink-0 flex-col items-center justify-center bg-transparent text-[#111827] shadow-none transition active:scale-95"
        >
          <svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#111827"
  strokeWidth="2.4"
  strokeLinecap="round"
  strokeLinejoin="round"
  aria-hidden="true"
  className="rmm-steel-cart-icon h-5 w-5 shrink-0 text-[#111827]"
>
  <path d="M16 5h6" />
  <path d="M19 2v6" />
  <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
  <path d="M4.564 5H12" />
  <path d="M6.25 14h12.712a2 2 0 0 0 1.991-1.57l.172-1.041" />
  <circle cx="18" cy="20" r="2" />
  <circle cx="8" cy="20" r="2" />
</svg>
          {cartCount > 0 && (
            <span className="absolute right-1 top-0 z-10 flex h-[17px] min-w-[17px] items-center justify-center rounded-full border-2 border-white bg-[#800020] px-1 text-[9px] font-extrabold leading-none text-white shadow-sm">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          )}          <span className="mt-0.5 text-[10px] font-semibold leading-none text-[#111827]">Cart</span>
        </Link>

        <Link
          href="/offer"
          className={`flex h-11 flex-1 flex-col items-center justify-center rounded-2xl text-[10px] font-bold transition ${
            pathname === "/offer" ? "bg-transparent text-[#800020]" : "text-[#202124]/75"
          }`}
        >
          <Gift className="size-4" />
          <span className="mt-0.5">Offer</span>
        </Link>

        <button
          type="button"
          onClick={() => { setMoreOpen(false); router.push("/more"); }}
          aria-expanded={moreOpen}
          aria-haspopup="menu"
          aria-label="More options"
          className={`flex h-11 flex-1 flex-col items-center justify-center rounded-2xl text-[10px] font-bold transition ${
            moreOpen || pathname === "/more"
              ? "bg-[#800020]/[0.07] text-[#800020]"
              : "text-[#202124]/75"
          }`}
        >
          <LayoutGrid className="size-4" />
          <span className="mt-0.5">More</span>
        </button>      </nav>

      {/* FLOATING CONTACT BUTTON */}
      <Link
        href="/contact"
        aria-label="Contact Rashid Mega Mart"
        className="fixed bottom-[82px] left-3 z-[60] flex items-center gap-2 rounded-full border border-[#E5B91B] bg-[#F7C928] py-2 pl-2 pr-4 text-xs font-extrabold text-[#202124] shadow-[0_10px_30px_rgba(32,33,36,0.20)] transition hover:scale-105 active:scale-95 md:bottom-6 md:left-auto md:right-6"
      >
        <Image
          src="/Whatsapp-3d.svg"
          alt=""
          aria-hidden="true"
          width={32}
          height={32}
          className="size-8 object-contain"
/>
        Contact
      </Link>
      {/* FULL-SCREEN MOBILE-FIRST SEARCH OVERLAY (ALL KITS) */}
      {searchOpen && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Search all grocery kits"
          onClick={(e) => {
            if (e.target === overlayRef.current) setSearchOpen(false);
          }}
          className="fixed inset-0 z-[90] flex flex-col bg-[#FFFDF8]/95 backdrop-blur-xl px-2.5 pt-2.5 sm:px-6 sm:pt-10"
        >
          <div
            ref={panelRef}
            className="mx-auto flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] border border-white/40 bg-transparent shadow-none sm:rounded-[28px]"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex shrink-0 items-center gap-2.5 border-b border-black/10 px-4 py-3.5 sm:px-5 sm:py-4"
            >
              <Search className="size-5 shrink-0 text-[#800020]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any kit by name or price..."
                className="w-full bg-transparent text-[15px] font-medium text-[#202124] placeholder:text-[#202124]/45 focus:outline-none sm:text-lg"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex size-9 shrink-0 items-center justify-center rounded-full bg-black/8 text-[#202124] active:scale-95"
              >
                <X className="size-4" />
              </button>
            </form>

            <div className="flex-1 overflow-y-auto p-3 sm:p-5">
              <p className="mb-2.5 px-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#202124]/55">
                {query.trim()
                  ? `Results (${filteredKits.length})`
                  : `All Kits (${filteredKits.length})`}
              </p>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {filteredKits.map((kit) => (
                  <Link
                    key={kit.slug}
                    href={`/kits/${kit.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="rmm-search-item group flex min-h-14 items-center justify-between rounded-2xl border border-white/70 bg-transparent/65 px-4 py-3 transition active:scale-[0.98] hover:border-[#800020]/30 hover:bg-transparent"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#202124] group-hover:text-[#800020]">
                        {kit.name}
                      </p>
                      {kit.subtitle && (
                        <p className="truncate text-xs text-[#202124]/60">{kit.subtitle}</p>
                      )}
                    </div>
                    <div className="ml-3 flex shrink-0 items-center gap-2">
                      {typeof kit.price === "number" && (
                        <div className="flex flex-col items-end leading-tight tabular-nums">
                          <span className="rounded-full bg-transparent px-2.5 py-0.5 text-xs font-black text-[#168447]">
                            ₹{kit.price.toLocaleString("en-IN")}
                          </span>
                          {(typeof kit.mrp === "number" && kit.mrp > kit.price) ||
                          (typeof kit.savings === "number" && kit.savings > 0) ? (
                            <span className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold text-[#202124]/55">
                              {typeof kit.mrp === "number" && kit.mrp > kit.price && (
                                <span className="line-through">
                                  ₹{kit.mrp.toLocaleString("en-IN")}
                                </span>
                              )}
                              {typeof kit.savings === "number" && kit.savings > 0 && (
                                <span className="font-bold text-[#800020]">
                                  Save ₹{kit.savings.toLocaleString("en-IN")}
                                </span>
                              )}
                            </span>
                          ) : null}
                        </div>
                      )}
                      <ArrowUpRight className="size-4 text-[#202124]/40 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#800020]" />
                    </div>
                  </Link>
                ))}

                {filteredKits.length === 0 && (
                  <div className="col-span-full rounded-2xl border border-dashed border-black/15 p-8 text-center text-sm text-[#202124]/65">
                    Koi kit nahi mila.{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        router.push("/kits");
                      }}
                      className="font-bold text-[#800020] underline"
                    >
                      Saare kits dekhein
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}