"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Gift,
  Home,
  LayoutGrid,
  Package,
  Phone,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { groceryKits } from "@/data/kits";
import { useCart } from "@/context/CartContext";

interface CartItemLike {
  quantity?: number;
}

interface CartLike {
  items?: CartItemLike[];
  totalItems?: number;
}

const desktopLinks = [
  { href: "/", label: "Home" },
  { href: "/kits", label: "Kits" },
  { href: "/offer", label: "Offer" },
  { href: "/more", label: "More" },
  { href: "/contact", label: "Contact" },
];

const leftDock = [
  { href: "/", label: "Home", icon: Home },
  { href: "/kits", label: "Kits", icon: Package },
];

const rightDock = [
  { href: "/offer", label: "Offer", icon: Gift },
  { href: "/more", label: "More", icon: LayoutGrid },
];

const sortedKits = [...groceryKits].sort((a, b) => a.price - b.price);

export default function Navbar() {
  const pathname = usePathname();
  const cart = useCart() as unknown as CartLike;
  const cartCount =
    typeof cart?.totalItems === "number"
      ? cart.totalItems
      : (cart?.items?.reduce((sum, item) => sum + (item.quantity ?? 1), 0) ?? 0);

  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
        window.setTimeout(() => inputRef.current?.focus(), 20);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [searchOpen]);

  const filteredKits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sortedKits;
    return sortedKits.filter((kit) => {
      const inName = kit.name.toLowerCase().includes(q);
      const inPrice = String(kit.price).includes(q);
      const inItems = kit.items.some((item) =>
        item.name.toLowerCase().includes(q)
      );
      return inName || inPrice || inItems;
    });
  }, [query]);

  const openSearch = () => {
    setSearchOpen(true);
    window.setTimeout(() => inputRef.current?.focus(), 20);
  };

  const closeSearch = () => {
    setSearchOpen(false);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <>
      {searchOpen && (
        <div
          onClick={closeSearch}
          aria-hidden="true"
          className="fixed inset-0 z-40 bg-[#202124]/30 backdrop-blur-[2px]"
        />
      )}

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-2.5 sm:px-6 sm:pt-3">
        <div
          ref={barRef}
          className={`relative mx-auto flex h-13 max-w-6xl items-center justify-between gap-2 rounded-full border px-3 transition-all duration-300 sm:h-14 sm:px-5 ${
            scrolled
              ? "border-[#202124]/15 bg-[#FAF7EF]/96 shadow-[0_14px_38px_-14px_rgba(32,24,14,0.22)] backdrop-blur-xl"
              : "border-[#800020]/15 bg-[#FAF7EF]/94 shadow-[0_6px_24px_-12px_rgba(32,24,14,0.12)] backdrop-blur-md"
          }`}
        >
          <Link
            href="/"
            onClick={closeSearch}
            className="flex shrink-0 items-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020]"
          >
            <Image
              src="/images/logo.png"
              alt="Rashid Mega Mart"
              width={144}
              height={44}
              priority
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>

          <div className="relative min-w-0 max-w-sm flex-1">
            <div
              onClick={openSearch}
              className={`flex h-9 w-full cursor-text items-center gap-2 rounded-full border px-3 transition-colors ${
                searchOpen
                  ? "border-[#800020]/50 bg-white shadow-[0_0_0_3px_rgba(128,0,32,0.08)]"
                  : "border-[#202124]/12 bg-white/85 hover:border-[#800020]/30 hover:bg-white"
              }`}
            >
              <Search
                size={14}
                className={searchOpen ? "text-[#800020]" : "text-[#6E6860]"}
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (!searchOpen) setSearchOpen(true);
                  if (listRef.current) listRef.current.scrollTop = 0;
                }}
                placeholder="Search kits..."
                aria-label="Search grocery kits"
                className="w-full min-w-0 bg-transparent text-xs font-medium text-[#202124] placeholder:text-[#8A847C] focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={(e) => {
                    e.stopPropagation();
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#202124]/10 text-[#202124] hover:bg-[#800020] hover:text-white"
                >
                  <X size={10} />
                </button>
              ) : (
                <span className="hidden font-mono text-[9px] font-semibold text-[#8A847C] sm:inline">
                  ⌘K
                </span>
              )}
            </div>

            {searchOpen && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="fixed inset-x-3 top-[68px] z-50 mx-auto flex max-h-[calc(100dvh-148px)] max-w-xl flex-col overflow-hidden rounded-3xl border border-[#202124]/14 bg-[#FFFEFB] shadow-[0_24px_64px_-14px_rgba(32,24,14,0.36)] sm:absolute sm:inset-x-auto sm:left-0 sm:right-0 sm:top-[calc(100%+10px)] sm:max-h-[420px] sm:max-w-none"
              >
                <div className="flex shrink-0 items-center justify-between border-b border-[#202124]/8 bg-[#FAF7EF]/70 px-3.5 py-2.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#7A746C]">
                  <span>
                    {query ? "Matching kits" : "All grocery kits"} ·{" "}
                    <span className="font-mono text-[#800020]">
                      {filteredKits.length}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={closeSearch}
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-[#202124] ring-1 ring-[#202124]/12 hover:bg-[#800020] hover:text-white"
                  >
                    <X size={11} />
                    Close
                  </button>
                </div>

                {filteredKits.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <p className="text-xs font-semibold text-[#202124]">
                      No kits found for &ldquo;{query}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="mt-2.5 rounded-full bg-[#FAF7EF] px-3.5 py-1.5 text-[11px] font-bold text-[#800020] ring-1 ring-[#800020]/20 hover:bg-[#800020] hover:text-white"
                    >
                      Show all {sortedKits.length} kits
                    </button>
                  </div>
                ) : (
                  <ul
                    ref={listRef}
                    style={{ WebkitOverflowScrolling: "touch" }}
                    className="flex-1 touch-pan-y space-y-1.5 overflow-y-auto overscroll-contain p-2.5 scroll-smooth"
                  >
                    {filteredKits.map((kit) => {
                      const hasOffer =
                        typeof kit.mrp === "number" && kit.mrp > kit.price;
                      return (
                        <li key={kit.id}>
                          <Link
                            href={`/kits/${kit.slug}`}
                            onClick={() => {
                              closeSearch();
                              setQuery("");
                            }}
                            className="group/item flex items-center justify-between gap-3 rounded-2xl border border-[#202124]/6 bg-[#FAF7EF]/55 px-3.5 py-2.5 transition-colors hover:border-[#800020]/20 hover:bg-[#FAF7EF]"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-extrabold text-[#202124] group-hover/item:text-[#800020] sm:text-sm">
                                {kit.name}
                              </p>
                              <p className="mt-0.5 truncate text-[11px] text-[#7A746C]">
                                {kit.items.length} items ·{" "}
                                {kit.items
                                  .slice(0, 3)
                                  .map((i) => i.name)
                                  .join(", ")}
                              </p>
                            </div>
                            <div className="flex shrink-0 items-center gap-2 tabular-nums">
                              <div className="text-right">
                                {hasOffer && (
                                  <p className="text-[10px] text-[#8A847C] line-through">
                                    ₹{(kit.mrp as number).toLocaleString("en-IN")}
                                  </p>
                                )}
                                <p className="text-xs font-black text-[#800020] sm:text-sm">
                                  ₹{kit.price.toLocaleString("en-IN")}
                                </p>
                              </div>
                              <ArrowUpRight
                                size={14}
                                className="text-[#8A847C] transition-transform group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-[#800020]"
                              />
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <nav aria-label="Primary" className="hidden items-center gap-0.5 md:flex">
              {desktopLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeSearch}
                    className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                      active
                        ? "bg-[#800020] text-[#FAF7EF]"
                        : "text-[#202124]/80 hover:bg-[#202124]/5 hover:text-[#800020]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/contact"
              onClick={closeSearch}
              className={`inline-flex h-9 items-center gap-1 rounded-full px-2.5 text-[11px] font-bold transition md:hidden ${
                isActive("/contact")
                  ? "bg-[#800020] text-white"
                  : "bg-white/90 text-[#800020] ring-1 ring-[#800020]/20 hover:bg-[#800020] hover:text-white"
              }`}
            >
              <Phone size={12} />
              <span>Contact</span>
            </Link>

            <Link
              href="/cart"
              onClick={closeSearch}
              aria-label={`Cart (${cartCount})`}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#168447] px-3 text-xs font-extrabold text-white transition hover:bg-[#106B38] active:scale-95"
            >
              <ShoppingBag size={14} strokeWidth={2.2} />
              <span className="font-mono text-[11px] leading-none">{cartCount}</span>
            </Link>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-3 left-1/2 z-50 flex w-[min(95vw,430px)] -translate-x-1/2 items-end justify-between rounded-[26px] border border-[#202124]/14 bg-[#FAF7EF]/96 px-2 py-1.5 shadow-[0_16px_42px_-12px_rgba(32,24,14,0.3)] backdrop-blur-xl md:hidden"
      >
        {leftDock.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeSearch}
              className={`flex h-11 flex-1 flex-col items-center justify-center rounded-2xl text-[10px] font-bold transition ${
                active
                  ? "bg-[#800020]/10 text-[#800020]"
                  : "text-[#202124]/75 hover:text-[#800020]"
              }`}
            >
              <Icon size={16} strokeWidth={active ? 2.4 : 1.9} />
              <span className="mt-0.5">{link.label}</span>
            </Link>
          );
        })}

        <Link
          href="/cart"
          onClick={closeSearch}
          aria-label={`Cart (${cartCount})`}
          className="relative -mt-4 flex h-13 w-13 shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-[#FAF7EF] bg-[#168447] text-white shadow-[0_10px_22px_rgba(22,132,71,0.36)] transition active:scale-95"
        >
          <ShoppingBag size={17} strokeWidth={2.2} />
          <span className="mt-0.5 font-mono text-[9px] font-black leading-none">
            {cartCount}
          </span>
        </Link>

        {rightDock.map((link) => {
          const Icon = link.icon;
          const active = isActive(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeSearch}
              className={`flex h-11 flex-1 flex-col items-center justify-center rounded-2xl text-[10px] font-bold transition ${
                active
                  ? "bg-[#800020]/10 text-[#800020]"
                  : "text-[#202124]/75 hover:text-[#800020]"
              }`}
            >
              <Icon size={16} strokeWidth={active ? 2.4 : 1.9} />
              <span className="mt-0.5">{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
