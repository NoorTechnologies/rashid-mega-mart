import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  FileText,
} from "lucide-react";

type PolicySection = {
  title: string;
  paragraphs: string[];
};

type PolicyPageProps = {
  title: string;
  description: string;
  sections: PolicySection[];
};

export default function PolicyPage({
  title,
  description,
  sections,
}: PolicyPageProps) {
  return (
    <main className="relative isolate overflow-hidden bg-[#FAF7EF] text-[#202124]">
      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#F7C928]/20 blur-[100px]" />
        <div className="absolute -right-32 top-64 h-96 w-96 rounded-full bg-[#168447]/15 blur-[110px]" />
        <div className="absolute bottom-40 left-1/3 h-72 w-72 rounded-full bg-[#800020]/10 blur-[100px]" />
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-5 sm:px-6 sm:pb-10 sm:pt-10 lg:px-8">
        <div className="relative overflow-hidden rounded-[25px] border border-white/90 bg-white/55 p-5 shadow-[0_25px_70px_-35px_rgba(35,40,25,0.4),inset_0_1px_0_white] backdrop-blur-2xl sm:rounded-[32px] sm:p-9 lg:p-12">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#F7C928]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-[#168447]/15 blur-3xl" />

          <div className="relative grid items-center gap-6 lg:grid-cols-[1fr_190px] lg:gap-10">
            <div>
              <Link
                href="/"
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-3.5 py-2 text-[11px] font-bold text-[#106B38] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <ArrowLeft size={14} />
                Back to store
              </Link>

              <div className="mb-3 flex items-center gap-2">
                <span className="h-1.5 w-7 rounded-full bg-[#168447]" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#106B38]">
                  Rashid Mega Mart · Official Policy
                </span>
              </div>

              <h1 className="max-w-3xl text-[36px] font-black leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                {title}<span className="text-[#168447]">.</span>
              </h1>

              <p className="mt-4 max-w-2xl text-[13px] leading-7 text-[#686868] sm:text-sm sm:leading-7">
                {description}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#888]">
                <span>Ghoghar, Rewa</span>
                <span className="h-1 w-1 rounded-full bg-[#F7C928]" />
                <span>Madhya Pradesh</span>
                <span className="h-1 w-1 rounded-full bg-[#F7C928]" />
                <span>Updated 25 Dec 2026</span>
              </div>
            </div>

            <div className="relative mx-auto hidden w-full max-w-[175px] [perspective:1000px] lg:block">
              <div className="absolute inset-3 rounded-[30px] bg-[#168447]/20 blur-2xl" />
              <div className="relative aspect-square rotate-[-4deg] rounded-[27px] border border-white bg-gradient-to-br from-white via-white/70 to-[#F7C928]/20 p-5 shadow-[0_25px_45px_-20px_rgba(0,0,0,0.3),inset_0_1px_0_white] transition duration-500 hover:rotate-0 hover:scale-105">
                <div className="flex h-full items-center justify-center rounded-[19px] border border-white bg-white/70 p-3 shadow-inner">
                  <Image
                    src="/images/logo.png"
                    alt="Rashid Mega Mart"
                    width={180}
                    height={180}
                    priority
                    className="h-full w-full object-contain drop-shadow-xl"
                  />
                </div>
              </div>
              <span className="absolute -bottom-3 -right-3 rounded-xl border border-white bg-[#F7C928] px-3 py-2 text-[9px] font-black uppercase tracking-wider shadow-lg">
                Trusted shopping
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main policy layout */}
      <section className="mx-auto max-w-7xl px-4 pb-10 pt-3 sm:px-6 sm:pb-16 lg:px-8">
        <div className="grid items-start gap-5 lg:grid-cols-[225px_minmax(0,1fr)] lg:gap-9">
          {/* Contents navigation */}
          <aside className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-white/90 bg-white/55 p-3 shadow-[0_15px_40px_-28px_rgba(0,0,0,0.35),inset_0_1px_0_white] backdrop-blur-2xl">
              <div className="mb-2 flex items-center gap-2 px-2 py-1">
                <FileText size={13} className="text-[#168447]" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#888]">
                  In this document
                </span>
              </div>

              <nav className="flex gap-1.5 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
                {sections.map((section, index) => (
                  <a
                    key={section.title}
                    href={`#policy-${index + 1}`}
                    className="flex shrink-0 items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-left text-[11px] font-semibold text-[#686868] transition hover:bg-[#168447]/10 hover:text-[#106B38] lg:w-full"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white text-[9px] font-black text-[#168447] shadow-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-3 hidden border-t border-[#202124]/10 px-2 pt-3 lg:block">
                <p className="text-[11px] leading-5 text-[#888]">
                  Need help understanding a policy?
                </p>
                <a
                  href="https://wa.me/918962531603"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#168447] hover:text-[#800020]"
                >
                  Contact support <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </aside>

          {/* Actual written content */}
          <div className="min-w-0">
            <div className="mb-3 flex items-center justify-between border-b border-[#800020]/15 pb-3">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#800020]">
                  Policy documentation
                </p>
                <p className="mt-1 text-[11px] text-[#888]">
                  Please read the following information carefully.
                </p>
              </div>
              <span className="rounded-full border border-[#168447]/15 bg-[#168447]/10 px-3 py-1.5 text-[10px] font-bold text-[#106B38]">
                {sections.length} Sections
              </span>
            </div>

            <div className="overflow-hidden rounded-[22px] border border-white/90 bg-white/55 shadow-[0_22px_60px_-38px_rgba(35,40,25,0.4),inset_0_1px_0_white] backdrop-blur-2xl sm:rounded-[26px]">
              {sections.map((section, index) => (
                <article
                  key={section.title}
                  id={`policy-${index + 1}`}
                  className="scroll-mt-28 border-b border-[#202124]/[0.07] px-4 py-5 last:border-0 sm:px-7 sm:py-7"
                >
                  <div className="grid grid-cols-[30px_minmax(0,1fr)] gap-3 sm:grid-cols-[40px_minmax(0,1fr)] sm:gap-5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#168447]/15 bg-gradient-to-br from-white to-[#168447]/10 text-[10px] font-black text-[#168447] shadow-sm sm:h-9 sm:w-9 sm:rounded-xl sm:text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                      <h2 className="text-[16px] font-extrabold leading-snug tracking-tight text-[#800020] sm:text-xl">
                        {section.title}
                      </h2>

                      <div className="mt-2.5 space-y-2.5 sm:mt-3 sm:space-y-3">
                        {section.paragraphs.map((paragraph, paragraphIndex) => (
                          <p
                            key={paragraphIndex}
                            className="text-[12px] leading-[1.8] text-[#555] sm:text-[14px] sm:leading-[1.85]"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Support */}
            <div className="relative mt-5 overflow-hidden rounded-[22px] border border-white/20 bg-gradient-to-br from-[#800020] via-[#70001C] to-[#460015] p-5 text-white shadow-[0_22px_45px_-22px_rgba(85,0,25,0.5),inset_0_1px_0_rgba(255,255,255,0.2)] sm:p-7">
              <div className="pointer-events-none absolute -right-10 -top-20 h-52 w-52 rounded-full bg-[#F7C928]/15 blur-3xl" />

              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white/15 p-2 shadow-inner backdrop-blur-xl">
                    <Image
                      src="/Whatsapp-3d.svg"
                      alt="WhatsApp"
                      width={40}
                      height={40}
                      unoptimized
                      className="h-full w-full object-contain drop-shadow-lg"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-bold sm:text-lg">
                      Need more information?
                    </h3>
                    <p className="mt-1 text-[11px] leading-5 text-white/70">
                      Talk directly with Rashid Mega Mart.
                    </p>
                  </div>
                </div>

                <a
                  href="https://wa.me/918962531603"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-[11px] font-extrabold text-[#800020] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#F7C928] hover:text-[#202124]"
                >
                  Chat on WhatsApp
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-center justify-between gap-2 border-t border-[#800020]/10 pt-4 text-center text-[10px] text-[#888] sm:flex-row sm:text-left">
          <span>© {new Date().getFullYear()} Rashid Mega Mart. All rights reserved.</span>
          <span>Ghoghar, Rewa · Madhya Pradesh</span>
        </div>
      </section>
    </main>
  );
}
