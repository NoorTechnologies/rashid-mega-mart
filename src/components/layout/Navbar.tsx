"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  ShieldCheck,
  MapPin,
  House,
  Package,
  Phone,
  Menu,
  X,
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
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { itemCount } = useCart();
  const deliveryLocation = "Rewa";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#E9E2D5] bg-[#FAF7EF]/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between gap-3">
            <Link href="/" className="flex shrink-0 items-center gap-2">
              <Image src="/images/logo.png" alt="Rashid Mega Mart" width={44} height={44} priority className="h-10 w-10 object-contain" />
              <div className="leading-tight">
                <span className="block text-sm font-extrabold text-[#202124] sm:text-base">Rashid Mega Mart</span>
                <span className="text-[10px] text-[#686868]">Everyday essentials</span>
              </div>
            </Link>

            <div className="hidden items-center gap-2 rounded-xl px-3 py-2 text-left md:flex">
              <MapPin size={19} className="text-[#168447]" />
              <div>
                <span className="block text-[10px] text-[#686868]">Delivering to</span>
                <span className="text-sm font-semibold text-[#202124]">{deliveryLocation}</span>
              </div>
            </div>

            <div className="hidden max-w-md flex-1 md:block">
              <div className="flex items-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4 py-2.5">
                <Search size={18} className="text-[#686868]" />
                <input type="search" placeholder="Search groceries, kits..." className="w-full bg-transparent text-sm outline-none" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button type="button" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)} className="rounded-full p-2.5 text-[#202124] hover:bg-white md:hidden">
                <Search size={21} />
              </button>

              <Link href="/cart" aria-label={`Cart, ${itemCount} items`} className="relative rounded-full bg-[#168447] p-2.5 text-white transition hover:bg-[#106B38]">
                <ShoppingCart size={21} />
                {itemCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F7C928] px-1 text-[10px] font-bold text-[#202124]">
                    {itemCount}
                  </span>
                )}
              </Link>

              <button type="button" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)} className="rounded-full p-2 text-[#202124] hover:bg-white md:hidden">
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>

          <div className="pb-3 md:hidden">
            <div className="flex items-center gap-2 rounded-lg bg-white px-3 py-2">
              <MapPin size={17} className="text-[#168447]" />
              <span className="text-xs text-[#686868]">Delivering to <strong className="ml-1 text-[#202124]">{deliveryLocation}</strong></span>
            </div>
          </div>

          {searchOpen && (
            <div className="pb-3 md:hidden">
              <input type="search" autoFocus placeholder="Search groceries, kits..." className="w-full rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm outline-none focus:border-[#168447]" />
            </div>
          )}

          <nav className="hidden items-center gap-7 pb-3 md:flex">
            <Link href="/" className="text-sm font-semibold text-[#168447]">Home</Link>
            <Link href="/kits" className="text-sm text-[#202124] hover:text-[#168447]">Grocery Kits</Link>
            
            <Link href="/contact" className="text-sm text-[#202124] hover:text-[#168447]">Contact</Link>
            <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} className="flex items-center gap-2 text-sm text-[#202124] hover:text-[#800020]">More <Menu size={15} /></button>
          </nav>

          {menuOpen && (
            <div className="border-t border-[#E9E2D5] py-3">
              <Link href="/contact" className="block rounded-lg px-3 py-3 text-sm hover:bg-white">Contact us</Link>
              <Link href="/delivery-policy" className="block rounded-lg px-3 py-3 text-sm hover:bg-white">Delivery policy</Link>
              <Link href="/terms-and-conditions" className="block rounded-lg px-3 py-3 text-sm hover:bg-white">Terms &amp; conditions</Link>
              <Link href="/admin/login" className="mt-1 flex items-center gap-2 rounded-lg border border-[#E9D9B8] bg-[#FFF8E8] px-3 py-3 text-sm font-bold text-[#800020] hover:bg-[#F7EACB]">
                <ShieldCheck size={17} />
                Admin Login
              </Link>
            </div>
          )}
        </div>
      </header>

      <nav aria-label="Main navigation" className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E9E2D5] bg-[#FAF7EF]/95 px-2 pb-[env(safe-area-inset-bottom)] pt-2 backdrop-blur-lg md:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-5">
          {navigation.map(({ label, href, icon: Icon }) =>
            label === "More" ? (
              <button
                key={label}
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                aria-label="Open more menu"
                className={`relative flex flex-col items-center gap-1 py-1.5 transition ${menuOpen ? "text-[#800020]" : "text-[#686868] hover:text-[#800020]"}`}
              >
                <Icon size={21} strokeWidth={2} />
                <span className="text-[10px] font-medium">More</span>
              </button>
            ) : (
              <Link key={label} href={href} className="relative flex flex-col items-center gap-1 py-1.5 text-[#686868] transition hover:text-[#168447]">
                <Icon size={21} strokeWidth={label === "Home" ? 2.5 : 2} className={label === "Home" ? "text-[#168447]" : ""} />
                {label === "Cart" && itemCount > 0 && (
                  <span className="absolute left-1/2 top-0 ml-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#800020] px-1 text-[9px] font-bold text-white">{itemCount}</span>
                )}
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            )
          )}
        </div>
      </nav>
    </>
  );
}




