"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Handshake,
  Headset,
  Palette,
  RotateCw,
  Wallet,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PRELOADER_SEEN_KEY = "al_noor_dev_preloader_seen";
const NOOR_STAMP_SRC = "/Noor/Stamp.png";
const WHATSAPP_URL =
  "https://wa.me/918962531603?text=Hi%20Al%20Noor%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project.";

const DEPARTMENTS = [
  {
    index: "01",
    name: "Sales & Business Development",
    description: "Leads, clients, marketing and business growth.",
    Icon: Handshake,
  },
  {
    index: "02",
    name: "Creative & Design",
    description: "UI/UX, graphics and branding.",
    Icon: Palette,
  },
  {
    index: "03",
    name: "Development & Engineering",
    description: "Websites, software and applications.",
    Icon: Code2,
  },
  {
    index: "04",
    name: "Support & Operations",
    description: "Client support, maintenance and project delivery.",
    Icon: Headset,
  },
  {
    index: "05",
    name: "Finance & Administration",
    description: "Accounts, billing, budgeting and administration.",
    Icon: Wallet,
  },
] as const;

const CAPABILITIES = [
  {
    code: "A",
    title: "Digital Storefronts",
    copy: "Fast, conversion-focused web commerce built for local and regional businesses.",
  },
  {
    code: "B",
    title: "Design Systems & Motion",
    copy: "Editorial typography, brand-locked color tokens, and disciplined GSAP choreography.",
  },
  {
    code: "C",
    title: "Full-Stack Delivery",
    copy: "Next.js App Router, clean APIs, WhatsApp workflows, and reliable production deploys.",
  },
] as const;

const PROCESS_STEPS = [
  { step: "01", title: "Audit", note: "Scope, brand assets, and real user goals." },
  { step: "02", title: "Art Direction", note: "Hierarchy, layout rhythm, and interactive motion." },
  { step: "03", title: "Engineering", note: "Responsive builds, database wiring, and QA." },
  { step: "04", title: "Handover", note: "Production launch, docs, and ongoing support." },
] as const;

function readPreloaderSeen(): boolean {
  try {
    return window.sessionStorage.getItem(PRELOADER_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markPreloaderSeen(): void {
  try {
    window.sessionStorage.setItem(PRELOADER_SEEN_KEY, "1");
  } catch {
    // Ignore storage quota or privacy-mode restrictions
  }
}

export default function DeveloperPage() {
  const pageRef = useRef<HTMLElement | null>(null);
  const preloaderRef = useRef<HTMLDivElement | null>(null);
  const cardFlipRef = useRef<HTMLDivElement | null>(null);
  const cardTiltRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const el = cardFlipRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.set(el, { rotateY: flipped ? 180 : 0 });
      return;
    }

    gsap.to(el, {
      rotateY: flipped ? 180 : 0,
      duration: 0.8,
      ease: "power3.inOut",
      transformPerspective: 1600,
    });
  }, [flipped]);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: reduce)", () => {
      if (preloaderRef.current) preloaderRef.current.style.display = "none";
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const alreadySeen = readPreloaderSeen();

        gsap.to(".sotd-scroll-bar", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        });

        const masterTl = gsap.timeline({ defaults: { ease: "power4.out" } });

        if (alreadySeen) {
          gsap.set(".sotd-preloader-curtain", { display: "none" });
        } else {
          masterTl
            .fromTo(
              ".sotd-preloader-word",
              { yPercent: 110, opacity: 0 },
              { yPercent: 0, opacity: 1, duration: 0.22, stagger: 0.03 }
            )
            .to(
              ".sotd-preloader-curtain",
              {
                yPercent: -100,
                duration: 0.44,
                ease: "power4.inOut",
                onStart: markPreloaderSeen,
              },
              "+=0.03"
            )
            .set(".sotd-preloader-curtain", { display: "none" });
        }

        const heroOverlap = alreadySeen ? 0 : "-=0.2";

        masterTl
          .from(
            ".sotd-hairline-top",
            { scaleX: 0, transformOrigin: "left center", duration: 0.75 },
            heroOverlap
          )
          .from(
            ".sotd-hero-line",
            { yPercent: 112, duration: 0.85, stagger: 0.06, clearProps: "transform" },
            "-=0.5"
          )
          .from(
            ".sotd-hero-fade",
            { y: 14, opacity: 0, duration: 0.6, stagger: 0.05, clearProps: "transform" },
            "-=0.55"
          )
          .from(
            ".sotd-card-stage",
            { y: 24, opacity: 0, duration: 0.75, clearProps: "transform" },
            "-=0.65"
          );

        gsap.utils.toArray<HTMLElement>(".sotd-band").forEach((band) => {
          gsap.from(band.querySelectorAll(".sotd-reveal"), {
            y: 18,
            opacity: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: band,
              start: "top 90%",
              once: true,
            },
          });
        });

        const marqueeTween = gsap.to(".sotd-marquee-track", {
          xPercent: -50,
          duration: 24,
          ease: "none",
          repeat: -1,
        });

        const marqueeEl = root.querySelector(".sotd-marquee");
        const pauseMarquee = () => marqueeTween.pause();
        const playMarquee = () => marqueeTween.resume();
        marqueeEl?.addEventListener("mouseenter", pauseMarquee);
        marqueeEl?.addEventListener("mouseleave", playMarquee);

        return () => {
          marqueeEl?.removeEventListener("mouseenter", pauseMarquee);
          marqueeEl?.removeEventListener("mouseleave", playMarquee);
        };
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const isDesktopHoverPointer = (e: React.PointerEvent<HTMLElement>) =>
    e.pointerType === "mouse" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktopHoverPointer(e)) return;
    const tilt = cardTiltRef.current;
    const glare = glareRef.current;
    if (!tilt) return;

    const rect = tilt.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    gsap.to(tilt, {
      rotateX: (0.5 - py) * 10,
      rotateY: (px - 0.5) * 14,
      duration: 0.35,
      ease: "power2.out",
      transformPerspective: 1400,
    });

    if (glare) {
      gsap.to(glare, {
        opacity: 0.2,
        xPercent: (px - 0.5) * 60,
        yPercent: (py - 0.5) * 60,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  const handleCardLeave = () => {
    if (cardTiltRef.current) {
      gsap.to(cardTiltRef.current, { rotateX: 0, rotateY: 0, duration: 0.65, ease: "power3.out" });
    }
    if (glareRef.current) {
      gsap.to(glareRef.current, { opacity: 0, duration: 0.4, ease: "power2.out" });
    }
  };

  const handleMagnetMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isDesktopHoverPointer(e)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    gsap.to(e.currentTarget, {
      x: (e.clientX - rect.left - rect.width / 2) * 0.18,
      y: (e.clientY - rect.top - rect.height / 2) * 0.2,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMagnetLeave = (e: React.PointerEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
  };

  const marqueeText =
    "AL NOOR TECHNOLOGIES  ·  DESIGN  ·  DEVELOP  ·  DELIVER  ·  REWA, MP  ·  ";

  return (
    <main
      ref={pageRef}
      className="relative min-h-screen w-full overflow-x-clip bg-[#FAF7EF] text-[#20211f] selection:bg-[#800020] selection:text-[#FAF7EF]"
    >
      {/* Session-guarded 0.7s Curtain Preloader */}
      <div
        ref={preloaderRef}
        aria-hidden="true"
        className="sotd-preloader-curtain pointer-events-none fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#800020] px-4 text-[#FAF7EF]"
      >
        <div className="flex flex-col items-center gap-2.5">
          <div className="border border-[#F7C928] bg-[#FAF7EF] p-1">
            <Image
              src={NOOR_STAMP_SRC}
              alt="Al Noor Technologies stamp"
              className="sotd-preloader-word block h-14 w-14 object-contain sm:h-16 sm:w-16"
            />
          </div>
          <span className="sotd-preloader-word text-xs font-extrabold uppercase tracking-[0.18em]">
            AL NOOR<span className="text-[#F7C928]">®</span>
          </span>
        </div>
      </div>

      {/* Top Scroll Progress Line */}
      <div
        aria-hidden="true"
        className="sotd-scroll-bar fixed inset-x-0 top-0 z-50 h-[2px] origin-left scale-x-0 bg-[#800020]"
      />

      {/* 1. COMPANY HERO */}
      <section className="mx-auto max-w-[1440px] px-4 pb-9 pt-4 sm:px-8 sm:pb-12 sm:pt-6 lg:px-14 lg:pb-16 lg:pt-9">
        <header className="relative flex items-center justify-between gap-3 pb-3">
          <Link
            href="/"
            className="min-w-0 shrink-0 text-xs font-bold tracking-[-0.03em] text-[#20211f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020] sm:text-sm"
          >
            AL NOOR<span className="text-[#800020]">®</span>
          </Link>

          <nav aria-label="Page sections" className="flex items-center gap-3 sm:gap-5">
            <Link
              href="#departments"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#20211f]/70 transition-colors hover:text-[#800020]"
            >
              Departments
            </Link>
            <Link
              href="#projects"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#20211f]/70 transition-colors hover:text-[#800020]"
            >
              Work
            </Link>
            <Link
              href="#contact"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#800020]"
            >
              Contact
            </Link>
          </nav>

          <div className="sotd-hairline-top absolute inset-x-0 bottom-0 h-px bg-[#20211f]/15" />
        </header>

        <div className="grid grid-cols-1 items-end gap-7 pt-6 sm:pt-9 lg:grid-cols-12 lg:gap-8 lg:pt-12">
          <div className="min-w-0 lg:col-span-7">
            <p className="sotd-hero-fade mb-2.5 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#168447]">
              <span className="h-1.5 w-1.5 bg-[#168447]" aria-hidden="true" />
              <span>Rewa, Madhya Pradesh</span>
            </p>

            <h1 className="font-semibold leading-[0.92] tracking-[-0.055em] text-[#20211f] text-[clamp(2.5rem,11.5vw,8rem)] sm:tracking-[-0.075em]">
              <span className="block overflow-hidden">
                <span className="sotd-hero-line block">Design.</span>
              </span>
              <span className="block overflow-hidden sm:pl-[0.35em]">
                <span className="sotd-hero-line block">Develop.</span>
              </span>
              <span className="block overflow-hidden">
                <span className="sotd-hero-line block font-serif font-normal italic text-[#800020]">
                  Deliver.
                </span>
              </span>
            </h1>

            <div className="sotd-hero-fade mt-5 flex flex-col gap-4 border-t border-[#20211f]/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[380px] text-[13px] leading-[1.6] text-[#20211f]/80 sm:text-sm">
                Editorial digital engineering, storefronts, and systems built for measurable commercial clarity.
              </p>

              {/* Punchy Hero CTA */}
              <Link
                href="#contact"
                onPointerMove={handleMagnetMove}
                onPointerLeave={handleMagnetLeave}
                className="group relative inline-flex min-h-[46px] w-fit items-center gap-3 overflow-hidden border border-[#20211f] bg-[#800020] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.15em] text-[#FAF7EF] shadow-[4px_4px_0px_#F7C928] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20211f] hover:text-[#F7C928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020]"
              >
                <span className="relative z-10">Start a conversation</span>
                <span className="relative z-10 flex h-6 w-6 items-center justify-center border border-[#F7C928]/60 bg-[#20211f]/40 text-[#F7C928] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          {/* Interactive 3D ID Card */}
          <div className="sotd-card-stage mx-auto w-full max-w-[300px] sm:max-w-[350px] lg:col-span-5 lg:ml-auto lg:mr-0">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[#20211f]/60">
              <span>ID / 001</span>
              <span>{flipped ? "Reverse" : "Front"}</span>
            </div>

            <div
              className="relative [perspective:1600px]"
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
            >
              <div
                ref={cardTiltRef}
                className="relative will-change-transform [transform-style:preserve-3d]"
              >
                <button
                  type="button"
                  onClick={() => setFlipped((v) => !v)}
                  aria-label="Flip Al Noor Technologies identity card"
                  aria-pressed={flipped}
                  className="relative block w-full cursor-pointer border border-[#20211f]/15 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020]"
                >
                  <div
                    ref={cardFlipRef}
                    className="relative w-full will-change-transform [transform-style:preserve-3d]"
                  >
                    <div className="relative [backface-visibility:hidden]">
                      <Image
                        src="/Noor/1.png"
                        alt="Al Noor Technologies ID card front"
                        className="block h-auto w-full"
                      />
                      <div
                        ref={glareRef}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#FAF7EF]/20 opacity-0 mix-blend-overlay"
                      />
                    </div>
                    <div className="absolute inset-0 bg-[#FAF7EF] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <Image
                        src="/Noor/2.png"
                        alt="Al Noor Technologies ID card back"
                        className="h-full w-full object-fill"
                      />
                    </div>
                  </div>
                </button>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between border-t border-[#20211f]/15 pt-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#20211f]/60">
                Al Noor Technologies
              </span>
              <button
                type="button"
                onClick={() => setFlipped((v) => !v)}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#800020] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020]"
              >
                <RotateCw size={12} aria-hidden="true" />
                <span>{flipped ? "Front" : "Flip card"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section aria-labelledby="who-we-are-heading" className="sotd-band border-t border-[#20211f]/15">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 py-9 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-16">
          <div className="sotd-reveal min-w-0 lg:col-span-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#800020]">
              01 — Who We Are
            </span>
            <div className="mt-2 flex items-center gap-3">
              <h2
                id="who-we-are-heading"
                className="font-semibold leading-[0.95] tracking-[-0.05em] text-[clamp(1.85rem,7vw,3.2rem)]"
              >
                Al <span className="font-serif font-normal italic">Noor.</span>
              </h2>
              <Image
                src={NOOR_STAMP_SRC}
                alt="Al Noor Technologies official stamp"
                className="h-9 w-9 shrink-0 object-contain"
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <p className="sotd-reveal font-medium leading-[1.32] tracking-[-0.025em] text-[#20211f] text-[clamp(1.15rem,3.6vw,1.9rem)]">
              Al Noor Technologies is an independent technology studio focused on digital development, modern web experiences, and practical solutions.
            </p>
            <p className="sotd-reveal mt-3 max-w-[600px] text-[13px] leading-[1.65] text-[#20211f]/75 sm:text-sm">
              Built for clarity, speed, and longevity — serving local commerce, founders, and growing teams from Rewa, Madhya Pradesh.
            </p>
          </div>
        </div>
      </section>

      {/* 3. OUR DEPARTMENTS */}
      <section
        id="departments"
        aria-labelledby="our-departments-heading"
        className="sotd-band border-t border-[#20211f]/15"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 py-9 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-16">
          <div className="sotd-reveal min-w-0 lg:col-span-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#800020]">
              02 — Our Departments
            </span>
            <h2
              id="our-departments-heading"
              className="mt-2 font-semibold leading-[0.95] tracking-[-0.05em] text-[clamp(1.85rem,7vw,3.2rem)]"
            >
              Five <span className="font-serif font-normal italic text-[#800020]">Units.</span>
            </h2>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <ol className="divide-y divide-[#20211f]/15 border-y border-[#20211f]/15">
              {DEPARTMENTS.map(({ index, name, description, Icon }) => (
                <li key={index} className="sotd-reveal group py-3.5 sm:py-4">
                  <div className="flex items-start gap-3 sm:grid sm:grid-cols-[2.5rem_2.5rem_1fr_auto] sm:items-center sm:gap-4">
                    <span className="hidden font-mono text-[10px] text-[#20211f]/55 sm:block">
                      {index}
                    </span>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#20211f]/20 bg-[#FAF7EF] text-[#800020] transition-colors duration-200 group-hover:border-[#800020] group-hover:bg-[#800020] group-hover:text-[#FAF7EF]">
                      <Icon size={17} strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-[#20211f] sm:text-lg">
                        {name}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] leading-[1.55] text-[#20211f]/75 sm:text-sm">
                        {description}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="hidden h-2 w-2 bg-[#F7C928] transition-colors duration-200 group-hover:bg-[#168447] sm:block"
                    />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO */}
      <section aria-labelledby="what-we-do-heading" className="sotd-band border-t border-[#20211f]/15">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 py-9 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-16">
          <div className="sotd-reveal min-w-0 lg:col-span-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#800020]">
              03 — What We Do
            </span>
            <h2
              id="what-we-do-heading"
              className="mt-2 font-semibold leading-[0.95] tracking-[-0.05em] text-[clamp(1.85rem,7vw,3.2rem)]"
            >
              Capabilities<span className="text-[#800020]">.</span>
            </h2>
          </div>

          <div className="min-w-0 divide-y divide-[#20211f]/15 border-y border-[#20211f]/15 lg:col-span-8">
            {CAPABILITIES.map((item) => (
              <div
                key={item.code}
                className="sotd-reveal grid grid-cols-[2rem_1fr] items-baseline gap-3 py-3.5 sm:grid-cols-[3rem_14rem_1fr] sm:gap-5"
              >
                <span className="font-mono text-[11px] font-bold text-[#168447]">{item.code}</span>
                <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-[#20211f]">
                  {item.title}
                </h3>
                <p className="col-span-2 text-[12.5px] leading-[1.6] text-[#20211f]/75 sm:col-span-1 sm:text-sm">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MISSION, VISION & VALUES */}
      <section aria-labelledby="mvv-heading" className="sotd-band border-t border-[#20211f]/15">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 py-9 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-16">
          <div className="sotd-reveal min-w-0 lg:col-span-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#800020]">
              04 — Compass
            </span>
            <h2
              id="mvv-heading"
              className="mt-2 font-semibold leading-[0.95] tracking-[-0.05em] text-[clamp(1.85rem,7vw,3.2rem)]"
            >
              Mission, Vision <span className="font-serif font-normal italic">&amp; Values.</span>
            </h2>
          </div>

          <dl className="min-w-0 space-y-4 lg:col-span-8">
            <div className="sotd-reveal border-l-2 border-[#800020] pl-4">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#800020]">
                Mission
              </dt>
              <dd className="mt-1 text-[13px] leading-[1.6] text-[#20211f] sm:text-sm">
                Ship reliable, high-craft digital products that solve real operational problems.
              </dd>
            </div>
            <div className="sotd-reveal border-l-2 border-[#168447] pl-4">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#168447]">
                Vision
              </dt>
              <dd className="mt-1 text-[13px] leading-[1.6] text-[#20211f] sm:text-sm">
                Set the benchmark for editorial engineering among regional and independent studios.
              </dd>
            </div>
            <div className="sotd-reveal border-l-2 border-[#F7C928] pl-4">
              <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#20211f]">
                Values
              </dt>
              <dd className="mt-1 text-[13px] leading-[1.6] text-[#20211f] sm:text-sm">
                Restraint over noise, honest timelines, accessible UX, and verifiable production quality.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 6. FOUNDER & LEADERSHIP */}
      <section aria-labelledby="leadership-heading" className="sotd-band border-t border-[#20211f]/15">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 py-9 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-16">
          <div className="sotd-reveal min-w-0 lg:col-span-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#800020]">
              05 — Leadership
            </span>
            <h2
              id="leadership-heading"
              className="mt-2 font-semibold leading-[0.95] tracking-[-0.05em] text-[clamp(1.85rem,7vw,3.2rem)]"
            >
              Founder &amp; <span className="font-serif font-normal italic">Leadership.</span>
            </h2>
          </div>

          <div className="sotd-reveal flex min-w-0 flex-col justify-between gap-3 border-t border-[#20211f]/15 pt-4 lg:col-span-8 sm:flex-row sm:items-end sm:border-t-0 sm:pt-0">
            <div className="min-w-0 max-w-[540px]">
              <h3 className="text-lg font-semibold tracking-[-0.025em] text-[#20211f] sm:text-xl">
                Founder &amp; CS Engineer
              </h3>
              <p className="mt-1 text-[13px] leading-[1.65] text-[#20211f]/75 sm:text-sm">
                Leads product architecture, frontend craft, and client delivery across design, engineering, and operations.
              </p>
            </div>
            <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-[#800020]">
              Rewa, MP
            </span>
          </div>
        </div>
      </section>

      {/* 7. HOW WE WORK */}
      <section aria-labelledby="how-we-work-heading" className="sotd-band border-t border-[#20211f]/15">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 py-9 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-16">
          <div className="sotd-reveal min-w-0 lg:col-span-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#800020]">
              06 — Process
            </span>
            <h2
              id="how-we-work-heading"
              className="mt-2 font-semibold leading-[0.95] tracking-[-0.05em] text-[clamp(1.85rem,7vw,3.2rem)]"
            >
              How We <span className="font-serif font-normal italic text-[#800020]">Work.</span>
            </h2>
          </div>

          <ol className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {PROCESS_STEPS.map((s) => (
              <li
                key={s.step}
                className="sotd-reveal min-w-0 border-t-2 border-[#20211f] pt-3 transition-colors duration-200 hover:border-[#800020]"
              >
                <span className="font-mono text-[10px] font-bold text-[#800020]">{s.step}</span>
                <h3 className="mt-1 text-[15px] font-semibold tracking-[-0.02em] text-[#20211f]">
                  {s.title}
                </h3>
                <p className="mt-1 text-[12.5px] leading-[1.55] text-[#20211f]/75">{s.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. FEATURED PROJECTS — No large image, Click to Rashid CTA */}
      <section
        id="projects"
        aria-labelledby="featured-projects-heading"
        className="sotd-band border-t border-[#20211f]/15"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-4 px-4 py-9 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-16">
          <div className="sotd-reveal min-w-0 lg:col-span-4">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#800020]">
              07 — Featured Projects
            </span>
            <h2
              id="featured-projects-heading"
              className="mt-2 font-semibold leading-[0.95] tracking-[-0.05em] text-[clamp(1.85rem,7vw,3.2rem)]"
            >
              Rashid <span className="font-serif font-normal italic text-[#800020]">Mart.</span>
            </h2>
          </div>

          <div className="sotd-reveal min-w-0 lg:col-span-8">
            <Link
              href="/"
              aria-label="Click to Rashid Mega Mart storefront"
              className="group relative flex flex-col justify-between gap-4 border-2 border-[#20211f] bg-[#FAF7EF] p-4 shadow-[5px_5px_0px_#800020] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#800020] hover:bg-[#800020] hover:text-[#FAF7EF] hover:shadow-[5px_5px_0px_#F7C928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020] sm:flex-row sm:items-center sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <Image
                  src="/images/logo.png"
                  alt="Rashid Mega Mart logo"
                  className="h-11 w-11 shrink-0 border border-[#F7C928] bg-[#FAF7EF] p-0.5 object-contain"
                />
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#168447] group-hover:text-[#F7C928]">
                    <span className="h-1.5 w-1.5 bg-[#168447] group-hover:bg-[#F7C928]" aria-hidden="true" />
                    <span>Live Storefront · Rewa, MP</span>
                  </span>
                  <span className="mt-0.5 block text-base font-bold tracking-[-0.02em] sm:text-lg">
                    Rashid Mega Mart
                  </span>
                </div>
              </div>

              <span className="inline-flex min-h-[44px] w-fit shrink-0 items-center gap-2.5 border border-[#F7C928] bg-[#20211f] px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F7C928] transition-colors duration-200 group-hover:bg-[#FAF7EF] group-hover:text-[#20211f]">
                <span>Click to Rashid</span>
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Slim Marquee */}
      <div
        aria-hidden="true"
        className="sotd-marquee overflow-hidden border-t border-[#20211f]/12 bg-[#FAF7EF] py-3"
      >
        <div className="sotd-marquee-track flex w-max whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.26em] text-[#20211f]/35">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      {/* 9. CONTACT / FINAL CTA */}
      <footer id="contact" className="sotd-band relative bg-[#20211f] text-[#FAF7EF]">
        <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14 lg:px-14 lg:py-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="sotd-reveal min-w-0">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#F7C928]">
                08 — Contact
              </span>
              <h2 className="mt-2 font-semibold leading-[0.92] tracking-[-0.06em] text-[clamp(2.4rem,10vw,5.8rem)]">
                Let&apos;s work together
                <span className="font-serif font-normal italic text-[#800020]">.</span>
              </h2>
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onPointerMove={handleMagnetMove}
              onPointerLeave={handleMagnetLeave}
              className="sotd-reveal group inline-flex min-h-[58px] w-fit items-center gap-3.5 border-2 border-[#F7C928] bg-[#800020] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#FAF7EF] shadow-[5px_5px_0px_#168447] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAF7EF] hover:text-[#20211f] hover:shadow-[5px_5px_0px_#F7C928] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7C928] sm:px-7 sm:text-xs"
            >
              <span className="h-2.5 w-2.5 shrink-0 bg-[#168447]" aria-hidden="true" />
              <Image src="/Whatsapp-3d.svg" alt="" width={22} height={22} className="shrink-0" />
              <span className="flex flex-col items-start leading-tight">
                <span>Chat on WhatsApp</span>
                <span className="font-mono text-[9px] font-medium tracking-[0.18em] text-[#F7C928] group-hover:text-[#800020]">
                  Instant reply
                </span>
              </span>
              <ArrowUpRight
                size={16}
                className="ml-1 text-[#F7C928] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#800020]"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="sotd-reveal mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#FAF7EF]/15 pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FAF7EF]/60 sm:mt-12">
            <span>Al Noor Technologies</span>
            <span>Technology Partner</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
