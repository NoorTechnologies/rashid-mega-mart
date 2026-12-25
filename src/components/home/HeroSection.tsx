"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowRight, PackageCheck } from "lucide-react";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = heroRef.current;
    if (!element) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".hero-eyebrow", { y: 18, opacity: 0, duration: 0.6 })
        .from(
          ".hero-heading",
          { y: 35, opacity: 0, duration: 0.85 },
          "-=0.3"
        )
        .from(
          ".hero-description, .hero-actions",
          { y: 20, opacity: 0, duration: 0.65, stagger: 0.12 },
          "-=0.4"
        )
        .from(
          ".hero-bag",
          { y: 55, scale: 0.88, opacity: 0, duration: 1.1 },
          "-=0.65"
        )
        .from(
          ".hero-float",
          { scale: 0.7, opacity: 0, duration: 0.6, stagger: 0.12 },
          "-=0.65"
        );

      gsap.to(".hero-bag", {
        y: -10,
        duration: 3.2,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
        delay: 1.1,
      });

      gsap.to(".hero-orbit", {
        rotation: 360,
        duration: 35,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
    }, element);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-hidden bg-[#FAF7EF] px-4 pb-7 pt-6 sm:px-8 sm:pb-16 sm:pt-14"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute -right-32 top-24 -z-10 h-80 w-80 rounded-full bg-[#F7C928]/15 blur-[90px]" />
      <div className="pointer-events-none absolute -left-36 bottom-10 -z-10 h-80 w-80 rounded-full bg-[#168447]/10 blur-[90px]" />

      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <div className="hero-eyebrow inline-flex items-center gap-2 rounded-full border border-[#800020]/15 bg-white/75 px-4 py-2 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#168447]" />
            <span className="text-[11px] font-extrabold tracking-[0.12em] text-[#800020] sm:text-xs">
              FREE DELIVERY UP TO 5 KM
            </span>
          </div>

          <h1 className="hero-heading mt-4 max-w-4xl text-[clamp(2.15rem,9.5vw,2.8rem)] font-black leading-[0.99] tracking-[-0.065em] text-[#202124] sm:mt-8 sm:text-6xl lg:text-[5.25rem]">
            Everyday needs.
            <br />
            <span className="relative inline-block text-[#800020]">
              Packed with care.
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 340 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8C83 1 244 1 337 7"
                  stroke="#F7C928"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-description mt-4 max-w-md text-[13px] leading-6 text-[#686868] sm:text-base sm:leading-8">
            Your weekly and monthly grocery essentials, thoughtfully packed for
            your home. Good value, made simple.
          </p>

          {/* Branded grocery bag visual */}
          <div className="relative mt-2 w-full max-w-[390px] sm:mt-8 sm:max-w-[470px]">
            <div className="hero-orbit pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#800020]/15" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F7C928]/20 blur-[55px]" />

            <div className="hero-bag relative z-10 mx-auto aspect-[1/0.88] w-full max-w-[340px] sm:aspect-[1/1.04] sm:max-w-[410px]">
              <Image
                src="/images/Rashid%20Mega%20Mart%20Grocery%20Bag.png"
                alt="Rashid Mega Mart branded grocery bag filled with grocery essentials"
                fill
                priority
                sizes="(max-width: 640px) 90vw, 410px"
                className="object-contain drop-shadow-[0_24px_24px_rgba(64,36,24,0.13)]"
              />
            </div>

            {/* Floating labels */}
            <div className="hero-float absolute left-0 top-[22%] z-20 rounded-2xl border border-white/80 bg-white/90 px-3 py-2.5 shadow-[0_8px_28px_rgba(45,32,20,0.09)] sm:-left-5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#168447]/10">
                  <PackageCheck className="h-4 w-4 text-[#168447]" />
                </span>
                <span className="text-left">
                  <span className="block text-[10px] font-bold text-[#202124] sm:text-xs">
                    Grocery kits
                  </span>
                  <span className="block text-[9px] text-[#777] sm:text-[10px]">
                    Weekly &amp; monthly
                  </span>
                </span>
              </div>
            </div>

            <div className="hero-float absolute bottom-[17%] right-0 z-20 rounded-2xl border border-white/80 bg-white/90 px-3 py-2.5 shadow-[0_8px_28px_rgba(45,32,20,0.09)] sm:-right-5 sm:px-4 sm:py-3">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#F7C928]/20 text-sm">
                  <span aria-hidden="true">✦</span>
                </span>
                <span className="text-left">
                  <span className="block text-[10px] font-bold text-[#202124] sm:text-xs">
                    Packed with care
                  </span>
                  <span className="block text-[9px] text-[#777] sm:text-[10px]">
                    For your home
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* 3D Tactile Buttons */}
          <div className="hero-actions mt-2 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
            <Link
              href="/kits"
              className="group relative inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-2xl border-t border-white/25 bg-gradient-to-b from-[#9A0027] to-[#800020] px-8 text-sm font-extrabold tracking-wide text-white shadow-[0_7px_0_#480012,0_16px_28px_rgba(72,0,18,0.28)] transition-all duration-150 hover:-translate-y-0.5 hover:from-[#A8002B] hover:to-[#880022] hover:shadow-[0_8px_0_#480012,0_20px_34px_rgba(72,0,18,0.34)] active:translate-y-[6px] active:shadow-[0_1px_0_#480012,0_4px_10px_rgba(72,0,18,0.22)] sm:min-h-14 sm:w-auto"
            >
              <span>Explore Grocery Kits</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>

            <a
              href="https://wa.me/918962531603"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-2xl border border-[#168447]/30 border-t-white bg-gradient-to-b from-white to-[#F2EFE6] px-8 text-sm font-extrabold text-[#106B38] shadow-[0_7px_0_#C9C1B0,0_14px_24px_rgba(45,32,20,0.12)] transition-all duration-150 hover:-translate-y-0.5 hover:from-white hover:to-[#FAF8F2] hover:shadow-[0_8px_0_#C9C1B0,0_18px_28px_rgba(45,32,20,0.16)] active:translate-y-[6px] active:shadow-[0_1px_0_#C9C1B0,0_4px_10px_rgba(45,32,20,0.1)] sm:min-h-14 sm:w-auto"
            >
              <Image
                src="/Whatsapp-3d.svg"
                alt="WhatsApp"
                width={23}
                height={23}
                className="h-[23px] w-[23px] object-contain drop-shadow-[0_2px_3px_rgba(0,0,0,0.18)] transition-transform duration-200 group-hover:scale-110"
              />
              <span>Order on WhatsApp</span>
            </a>
          </div>

          <div className="mt-6 flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-[#800020]/65">
            <ArrowDown className="h-3.5 w-3.5" />
            <span>DISCOVER MORE</span>
          </div>
        </div>
      </div>
    </section>
  );
}