"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Truck,
  MapPin,
  PackageCheck,
  Sparkles,
} from "lucide-react";

const values = [
  {
    number: "01",
    title: "Everyday value",
    description:
      "Thoughtfully selected grocery essentials and practical kits that make everyday shopping simpler.",
    icon: ShoppingBag,
  },
  {
    number: "02",
    title: "Packed with care",
    description:
      "We believe the little details matter. Every order deserves attention, care and responsibility.",
    icon: Heart,
  },
  {
    number: "03",
    title: "Local connection",
    description:
      "A neighbourhood-focused store built around the everyday needs of families in Rewa.",
    icon: MapPin,
  },
];

export default function AboutPage() {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".about-eyebrow", {
          y: 18,
          opacity: 0,
          duration: 0.6,
        })
        .from(
          ".about-title",
          {
            y: 45,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.3"
        )
        .from(
          ".about-copy",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.45"
        )
        .from(
          ".about-visual",
          {
            y: 35,
            opacity: 0,
            scale: 0.96,
            duration: 0.9,
          },
          "-=0.5"
        );

      gsap.utils.toArray<HTMLElement>(".about-reveal").forEach((element) => {
        gsap.from(element, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
      });

      gsap.to(".about-orbit", {
        rotation: 360,
        duration: 45,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={pageRef} className="overflow-hidden bg-[#FAF7EF] text-[#202124]">

      {/* HERO */}
      <section className="relative isolate overflow-hidden px-4 pb-10 pt-9 sm:px-8 sm:pb-16 sm:pt-16">
        <div className="pointer-events-none absolute -right-32 top-10 -z-10 h-80 w-80 rounded-full bg-[#F7C928]/20 blur-[100px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#168447]/10 blur-[100px]" />

        <div className="mx-auto max-w-6xl">
          <div className="about-eyebrow mb-5 flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#168447]">
            <span className="h-2 w-2 rounded-full bg-[#F7C928]" />
            The story behind your neighbourhood store
          </div>

          <div className="grid items-center gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div>
              <h1 className="about-title max-w-3xl text-[clamp(2.8rem,10vw,6.8rem)] font-black leading-[0.94] tracking-[-0.075em]">
                Everyday shopping.
                <span className="block text-[#800020]">
                  A little more thoughtful.
                </span>
              </h1>

              <p className="about-copy mt-5 max-w-xl text-sm leading-7 text-[#686868] sm:mt-7 sm:text-base sm:leading-8">
                We are Rashid Mega Mart — a local grocery store in Rewa,
                bringing everyday essentials and thoughtfully packed grocery
                kits closer to your home.
              </p>

              <div className="about-copy mt-6 flex flex-wrap gap-3">
                <Link
                  href="/kits"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#800020] px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#650019]"
                >
                  Explore our kits
                  <ArrowRight size={17} />
                </Link>

                <a
                  href="https://wa.me/918962531603"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#168447]/25 bg-white px-5 text-sm font-bold text-[#106B38] transition hover:border-[#168447]"
                >
                  <Image
                    src="/Whatsapp-3d.svg"
                    alt="WhatsApp"
                    width={21}
                    height={21}
                  />
                  Talk to us
                </a>
              </div>

              <div className="about-copy mt-7 flex items-center gap-2 text-xs font-semibold text-[#777267]">
                <MapPin size={15} className="text-[#168447]" />
                Proudly serving Rewa, Madhya Pradesh
              </div>
            </div>

            <div className="about-visual relative mx-auto w-full max-w-[520px]">
              <div className="about-orbit pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#800020]/20" />

              <div className="relative mx-auto aspect-square w-full max-w-[440px] overflow-hidden rounded-[2rem] bg-[#F2E9D8] sm:rounded-[2.75rem]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#F7C928]/20 via-transparent to-[#168447]/15" />
                <Image
                  src="/images/Rashid%20Mega%20Mart%20Grocery%20Bag.png"
                  alt="Rashid Mega Mart grocery bag"
                  fill
                  priority
                  sizes="(max-width: 640px) 90vw, 440px"
                  className="object-contain p-5 drop-shadow-[0_25px_25px_rgba(64,36,24,0.13)] sm:p-8"
                />

                <div className="absolute bottom-4 left-4 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-lg backdrop-blur-sm sm:bottom-6 sm:left-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#168447]">
                    Our promise
                  </p>
                  <p className="mt-1 text-sm font-extrabold text-[#202124]">
                    Packed with care.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <a
            href="#our-story"
            className="mt-10 inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#800020]/65 transition hover:text-[#800020]"
          >
            Discover our story
            <ArrowDown size={14} />
          </a>
        </div>
      </section>

      {/* BRAND STORY */}
      <section
        id="our-story"
        className="border-y border-[#E9E2D5] bg-white px-4 py-14 sm:px-8 sm:py-20"
      >
        <div className="about-reveal mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#168447]">
              01 / Our story
            </p>
            <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-0.05em] sm:text-5xl">
              A local store.
              <span className="block text-[#800020]">A familiar feeling.</span>
            </h2>
          </div>

          <div className="max-w-2xl">
            <p className="text-base leading-8 text-[#55534D] sm:text-lg sm:leading-9">
              Grocery shopping is part of everyday life. We wanted to make
              that experience feel more convenient, more organised and more
              approachable.
            </p>
            <p className="mt-4 text-sm leading-7 text-[#777267] sm:text-base sm:leading-8">
              Rashid Mega Mart brings together weekly and monthly grocery
              essentials, ready-to-explore kits and individual items for
              smaller needs. Our focus is simple: make it easier for families
              to discover what they need and place an order with confidence.
            </p>
            <div className="mt-7 h-1 w-20 rounded-full bg-[#F7C928]" />
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="about-reveal mb-8 max-w-2xl">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#168447]">
              02 / What matters to us
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.05em] sm:text-5xl">
              The little things make
              <span className="text-[#800020]"> a big difference.</span>
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.number}
                  className="about-reveal group rounded-2xl border border-[#E9E2D5] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#168447]/35 hover:shadow-xl sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold tracking-widest text-[#A69F91]">
                      {item.number}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF4E9] text-[#168447] transition group-hover:bg-[#168447] group-hover:text-white">
                      <Icon size={21} />
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-extrabold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#777267]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICE PROMISE */}
      <section className="bg-[#176B3A] px-4 py-14 text-white sm:px-8 sm:py-20">
        <div className="about-reveal mx-auto max-w-6xl">
          <div className="grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F7D978]">
                03 / Shopping made simple
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-0.05em] sm:text-5xl">
                Essentials at your doorstep.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/75 sm:text-base">
                Explore our grocery kits, send your order request and let our
                team help with the rest.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                <PackageCheck size={25} className="text-[#F7C928]" />
                <h3 className="mt-4 font-extrabold">Grocery kits</h3>
                <p className="mt-2 text-xs leading-6 text-white/70">
                  Weekly and monthly essentials for your home.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                <Truck size={25} className="text-[#F7C928]" />
                <h3 className="mt-4 font-extrabold">Free delivery up to 5 KM</h3>
                <p className="mt-2 text-xs leading-6 text-white/70">
                  Free delivery on eligible orders within the service area.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                <ShieldCheck size={25} className="text-[#F7C928]" />
                <h3 className="mt-4 font-extrabold">Owner confirmation</h3>
                <p className="mt-2 text-xs leading-6 text-white/70">
                  Our team confirms availability and order details.
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5">
                <Sparkles size={25} className="text-[#F7C928]" />
                <h3 className="mt-4 font-extrabold">Easy payment</h3>
                <p className="mt-2 text-xs leading-6 text-white/70">
                  Cash or UPI payment at the time of delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="px-4 py-14 sm:px-8 sm:py-20">
        <div className="about-reveal mx-auto max-w-5xl rounded-[1.75rem] bg-[#800020] px-6 py-10 text-center text-white sm:px-12 sm:py-14">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#F7D978]">
            Your neighbourhood grocery store
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-[-0.05em] sm:text-5xl">
            Let’s make everyday shopping easier.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/75">
            Explore our grocery kits or speak directly with our team in Rewa.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/kits"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F7C928] px-6 text-sm font-extrabold text-[#202124] transition hover:bg-white"
            >
              Explore grocery kits
              <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Contact our store
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E9E2D5] px-4 py-6 text-center">
        <p className="text-xs font-semibold text-[#777267]">
          Rashid Mega Mart · Rewa, Madhya Pradesh
        </p>
        <p className="mt-1.5 text-[11px] text-[#969084]">
          Created with heart by Noor Technologies
        </p>
      </footer>
    </main>
  );
}
