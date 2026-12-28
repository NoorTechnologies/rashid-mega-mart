
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight, Home, ShoppingBag } from "lucide-react";
import gsap from "gsap";

const mainLinks = [
  { label: "Home", href: "/" },
  { label: "Kits", href: "/kits" },
  { label: "Offers", href: "/offer" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "More", href: "/more" },
];

const footerLinks = [
  { label: "Shopping Cart", href: "/cart" },
  { label: "Checkout", href: "/checkout" },
  { label: "Contact Us", href: "/contact" },
];

export default function NotFound() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
        })
        .from(".not-found-header", {
          y: -10,
          autoAlpha: 0,
          duration: 0.55,
        })
        .from(
          ".not-found-logo",
          {
            scale: 0.94,
            autoAlpha: 0,
            duration: 0.65,
          },
          "-=0.2"
        )
        .from(
          ".not-found-content > *",
          {
            y: 14,
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.1,
          },
          "-=0.3"
        )
        .from(
          ".not-found-actions > *",
          {
            y: 10,
            autoAlpha: 0,
            duration: 0.45,
            stagger: 0.1,
          },
          "-=0.25"
        )
        .from(
          ".not-found-footer",
          {
            autoAlpha: 0,
            y: 8,
            duration: 0.45,
          },
          "-=0.1"
        );
    }, page);

    return () => ctx.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="flex min-h-screen flex-col bg-[#FAF7EF] text-[#202124]"
    >
      {/* Header */}
      <header className="not-found-header border-b border-[#202124]/10">
        <div className="mx-auto flex min-h-[72px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
          <Link
            href="/"
            aria-label="Rashid Mega Mart home"
            className="flex shrink-0 items-center gap-2.5"
          >
            <Image
              src="/images/logo.png"
              alt="Rashid Mega Mart Logo"
              width={48}
              height={48}
              priority
              className="h-10 w-10 object-contain sm:h-11 sm:w-11"
            />

            <span className="text-sm font-extrabold tracking-tight text-[#800020] sm:text-base">
              Rashid Mega Mart
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {mainLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-[#686868] transition-colors duration-200 hover:text-[#800020]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#202124]/10 transition-colors hover:border-[#800020]/30 hover:text-[#800020]"
          >
            <ShoppingBag size={17} strokeWidth={1.8} />
          </Link>
        </div>

        {/* Mobile navigation */}
        <nav
          aria-label="Mobile navigation"
          className="flex gap-6 overflow-x-auto border-t border-[#202124]/5 px-5 py-3 md:hidden"
        >
          {mainLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="shrink-0 text-xs font-medium text-[#686868] transition-colors hover:text-[#800020]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Main content */}
      <section className="flex flex-1 items-center justify-center px-5 py-16 sm:py-20">
        <div className="w-full max-w-xl text-center">
          {/* Original logo */}
          <Link
            href="/"
            aria-label="Return to Rashid Mega Mart"
            className="not-found-logo mx-auto mb-8 inline-flex"
          >
            <Image
              src="/images/logo.png"
              alt="Rashid Mega Mart"
              width={100}
              height={100}
              priority
              className="h-[76px] w-[76px] object-contain sm:h-[90px] sm:w-[90px]"
            />
          </Link>

          {/* Text */}
          <div className="not-found-content">
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#168447]">
              ERROR 404
            </p>

            <h1 className="mt-3 text-[32px] font-bold tracking-[-0.055em] text-[#202124] sm:text-[42px]">
              Page not found.
            </h1>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[#686868]">
              Sorry, we couldn&apos;t find the page you&apos;re looking for.
              It may have been moved or no longer exists.
            </p>
          </div>

          {/* Buttons */}
          <div className="not-found-actions mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#800020] px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#650019] sm:w-auto"
            >
              <Home size={16} />
              Back to Home
            </Link>

            <Link
              href="/kits"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[#202124]/15 px-7 text-sm font-semibold text-[#202124] transition-colors duration-200 hover:border-[#168447] hover:text-[#168447] sm:w-auto"
            >
              Explore Grocery Kits
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="not-found-content mt-9">
            <Link
              href="/contact"
              className="text-xs font-medium text-[#686868] transition-colors hover:text-[#800020]"
            >
              Need help? Contact us
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="not-found-footer border-t border-[#202124]/10">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Link
                href="/"
                className="text-sm font-bold text-[#800020]"
              >
                Rashid Mega Mart
              </Link>

              <p className="mt-1 text-xs text-[#686868]">
                Everyday essentials. Made simpler.
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-5 gap-y-3"
            >
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-xs font-medium text-[#686868] transition-colors hover:text-[#800020]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-5 border-t border-[#202124]/10 pt-4">
            <p className="text-center text-[10px] text-[#686868]">
              © {new Date().getFullYear()} Rashid Mega Mart. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
