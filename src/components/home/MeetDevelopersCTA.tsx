"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, Code2 } from "lucide-react";

export default function MeetDevelopersCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.matchMedia().add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          gsap.fromTo(
            ".meet-dev-content",
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: undefined,
            }
          );
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="meet-dev-heading"
      className="px-4 py-5 sm:px-6 sm:py-8"
    >
      <div className="meet-dev-content relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-[#800020]/15 bg-[#FAF7EF]">
        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#F7C928]/25 blur-3xl" />

        <div className="relative flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-px w-7 bg-[#800020]" />
              <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#800020]">
                Behind the digital experience
              </p>
            </div>

            <h2
              id="meet-dev-heading"
              className="text-2xl font-black tracking-tight text-[#202124] sm:text-3xl"
            >
              Meet Our <span className="text-[#800020]">Developers.</span>
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-[#686868]">
              Discover the team behind Rashid Mega Mart&apos;s digital
              experience.
            </p>

            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.13em] text-[#777267]">
              Designed & Developed by Al Noor Technologies
            </p>
          </div>

          <Link
            href="/developer"
            className="group inline-flex min-h-[50px] w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-[#800020] px-6 text-sm font-extrabold text-white shadow-[0_4px_0_#4A0012] transition-all duration-300 hover:-translate-y-1 hover:bg-[#650019] hover:shadow-[0_7px_0_#4A0012] active:translate-y-0 active:shadow-none sm:w-auto"
          >
            <Code2 size={18} />
            Meet Our Dev Team
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#F7C928] text-[#202124] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
