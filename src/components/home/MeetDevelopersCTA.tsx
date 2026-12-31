"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight, Code2 } from "lucide-react";

export default function MeetDevelopersCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".meet-dev-content",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="meet-dev-heading"
      className="px-3 py-4 sm:px-6 sm:py-6"
    >
      <div className="meet-dev-content relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-[#800020]/15 bg-white shadow-[0_12px_40px_rgba(32,33,36,0.06)]">
        <div className="grid h-1 grid-cols-4">
          <span className="bg-[#800020]" />
          <span className="bg-[#F7C928]" />
          <span className="bg-[#168447]" />
          <span className="bg-[#159A9C]" />
        </div>

        <div className="relative flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex items-center gap-2">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart"
                width={38}
                height={38}
                className="size-9 rounded-lg object-contain"
              />
              <span className="h-6 w-px bg-[#E9E2D5]" />
              <Image
                src="/Noor/Stamp.png"
                alt="Al Noor Technologies"
                width={38}
                height={38}
                className="size-9 object-contain"
              />
              <span className="ml-1 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#168447]">
                Technology Partner
              </span>
            </div>

            <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#800020]">
              Behind the digital experience
            </p>

            <h2
              id="meet-dev-heading"
              className="mt-1 text-xl font-black tracking-tight text-[#202124] sm:text-2xl"
            >
              Designed with purpose.{" "}
              <span className="text-[#800020]">Built by Al Noor.</span>
            </h2>

            <p className="mt-1.5 max-w-xl text-xs leading-5 text-[#686868] sm:text-sm">
              Discover the technology, design and development behind Rashid Mega Mart.
            </p>
          </div>

          <Link
            href="/developer"
            className="group inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#800020] px-5 text-xs font-extrabold text-white shadow-[0_3px_0_#4A0012] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#650019] hover:shadow-[0_5px_0_#4A0012] active:translate-y-0 active:shadow-none sm:w-auto"
          >
            <Code2 size={16} />
            Meet the Developers
            <span className="grid size-7 place-items-center rounded-full bg-[#F7C928] text-[#202124] transition-transform group-hover:rotate-45">
              <ArrowUpRight size={15} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}