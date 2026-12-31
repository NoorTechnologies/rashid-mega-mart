import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";

export default function DeveloperPage() {
  return (
    <main className="min-h-screen bg-[#FAF7EF] px-5 py-16 text-[#202124] sm:px-8">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#800020] transition hover:gap-3"
        >
          <ArrowLeft size={16} />
          Back to Rashid Mega Mart
        </Link>

        <section className="relative mt-12 overflow-hidden rounded-3xl bg-[#800020] px-6 py-14 text-white sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#F7C928]/20 blur-3xl" />

          <div className="relative max-w-3xl">
            <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.25em] text-[#F7C928]">
              Behind the digital experience
            </p>

            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">
              Built with vision.
              <br />
              <span className="text-[#F7C928]">Developed with purpose.</span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Discover the technology, creativity and engineering behind the
              Rashid Mega Mart digital experience.
            </p>

            <div className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#F7C928] px-5 py-3 font-extrabold text-[#202124]">
              <Code2 size={19} />
              A project by Al Noor Technologies
              <ArrowUpRight size={17} />
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#800020]">
            The project
          </p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
            Rashid Mega Mart
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#686868] sm:text-base">
            A modern grocery shopping experience designed to make discovering
            grocery kits and placing orders simple, accessible and convenient.
          </p>
        </section>

        <section className="border-t border-[#800020]/15 py-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#800020]">
            Designed & Developed by
          </p>
          <h2 className="mt-2 text-2xl font-black">Al Noor Technologies</h2>
          <p className="mt-2 text-sm text-[#686868]">
            Design. Develop. Deliver.
          </p>
        </section>
      </div>
    </main>
  );
}
