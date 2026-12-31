import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

type PolicySection = {
  title: string;
  paragraphs: string[];
};

type PolicyPageProps = {
  title: string;
  description: string;
  sections: PolicySection[];
};

const allPolicies = [
  { title: "Delivery Policy", href: "/delivery-policy", number: "01" },
  { title: "Returns & Refunds", href: "/returns-refunds", number: "02" },
  { title: "Privacy Policy", href: "/privacy-policy", number: "03" },
  { title: "Terms & Conditions", href: "/terms-and-conditions", number: "04" },
];
export default function PolicyPage({
  title,
  description,
  sections,
}: PolicyPageProps) {
  return (
    <main className="w-full min-w-0 overflow-x-hidden bg-[#FAF7EF] text-[#202124]">
      <div className="mx-auto w-full min-w-0 max-w-6xl px-4 pb-10 pt-4 sm:px-6 sm:pb-14 sm:pt-7 lg:px-8">

        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#686868] hover:text-[#800020]"
        >
          <ArrowLeft size={13} />
          Back to Home
        </Link>

        <header className="mt-5 flex w-full min-w-0 items-start gap-3 border-y border-black/10 py-5 sm:mt-7 sm:gap-5 sm:py-8">
          <Image
            src="/images/logo.png"
            alt="Rashid Mega Mart"
            width={64}
            height={64}
            className="h-10 w-10 shrink-0 object-contain sm:h-14 sm:w-14"
            priority
          />

          <div className="min-w-0 flex-1">
            <p className="mb-2 text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#168447] sm:text-[10px]">
              Rashid Mega Mart / Customer Information
            </p>

            <h1 className="break-words text-3xl font-black leading-[1.05] tracking-[-0.045em] text-[#800020] sm:text-5xl">
              {title}
            </h1>

            <p className="mt-2 max-w-2xl break-words text-xs leading-[1.7] text-[#686868] sm:mt-3 sm:text-sm sm:leading-7">
              {description}
            </p>
          </div>

          <div className="hidden h-16 w-1 shrink-0 bg-[#F7C928] sm:block" />
        </header>

        <div className="mt-5 grid w-full min-w-0 grid-cols-1 gap-6 sm:mt-8 sm:gap-9 lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-12">

          <aside className="w-full min-w-0">
            <p className="mb-2 text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#168447]">
              On This Page
            </p>

            <nav className="flex w-full min-w-0 flex-wrap gap-1.5">
              {sections.map((section, index) => (
                <a
                  key={section.title}
                  href={`#policy-${index + 1}`}
                  className="max-w-full rounded-full border border-black/10 px-2.5 py-2 text-[10px] leading-tight text-[#555] transition-colors hover:border-[#800020] hover:bg-[#800020] hover:text-white sm:text-[11px] lg:w-full lg:rounded-md lg:border-transparent lg:px-2"
                >
                  <span className="mr-1 font-extrabold text-[#168447]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="w-full min-w-0">
            <div className="mb-3 flex w-full min-w-0 flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-3">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#800020]">
                Policy Details
              </p>
              <p className="text-[10px] text-[#777]">
                {String(sections.length).padStart(2, "0")} Sections
              </p>
            </div>

            <div className="w-full min-w-0 divide-y divide-black/10">
              {sections.map((section, index) => (
                <section
                  key={section.title}
                  id={`policy-${index + 1}`}
                  className="flex w-full min-w-0 scroll-mt-24 gap-3 py-4 sm:gap-5 sm:py-6"
                >
                  <span className="shrink-0 pt-0.5 text-[11px] font-black tabular-nums text-[#168447]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="w-full min-w-0 flex-1">
                    <h2 className="break-words text-[15px] font-extrabold leading-snug tracking-tight text-[#202124] sm:text-lg">
                      {section.title}
                    </h2>

                    <div className="mt-2 space-y-2">
                      {section.paragraphs.map((paragraph, paragraphIndex) => (
                        <p
                          key={paragraphIndex}
                          className="w-full min-w-0 break-words text-[12px] leading-[1.75] text-[#626262] [overflow-wrap:anywhere] sm:text-sm sm:leading-[1.8]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-5 border-t border-black/10 pt-4 sm:mt-7 sm:pt-5">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#168447]">
                Explore Other Policies
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {allPolicies
                  .filter((policy) => policy.title !== title)
                  .map((policy) => (
                    <Link
                      key={policy.href}
                      href={policy.href}
                      className="group flex min-w-0 items-center justify-between gap-2 border border-black/10 bg-white/40 px-3 py-3 transition-colors hover:border-[#800020]/40 hover:bg-white"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="text-[10px] font-black text-[#168447]">
                          {policy.number}
                        </span>
                        <span className="break-words text-[11px] font-bold text-[#333]">
                          {policy.title}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="shrink-0 text-[#800020] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  ))}
              </div>
            </div>
            <div className="mt-5 flex w-full min-w-0 flex-col gap-3 border-t border-black/10 pt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-5">
              <div className="min-w-0">
                <p className="text-[13px] font-extrabold">
                  Need help or clarification?
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#777]">
                  Talk directly with the Rashid Mega Mart team.
                </p>
              </div>

              <Link
                href="https://wa.me/918962531603"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#800020] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-[0_3px_0_#4d0013] sm:w-auto"
              >
                <Image
                  src="/Whatsapp-3d.svg"
                  alt="WhatsApp"
                  width={22}
                  height={22}
                  className="h-[22px] w-[22px] object-contain"
                />
                Contact on WhatsApp
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}