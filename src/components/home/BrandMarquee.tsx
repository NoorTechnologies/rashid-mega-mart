"use client";

const CLIENT_ID = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID;

const brands = [
  { name: "Aashirvaad", domain: "aashirvaad.com" },
  { name: "Fortune", domain: "fortunefoods.com" },
  { name: "Tata Sampann", domain: "tatasampann.com" },
  { name: "India Gate", domain: "indiagatefoods.com" },
  { name: "Daawat", domain: "daawat.com" },
  { name: "MDH", domain: "mdhspices.com" },
  { name: "Everest", domain: "everestspices.com" },
  { name: "Amul", domain: "amul.com" },
  { name: "Britannia", domain: "britannia.co.in" },
  { name: "Parle", domain: "parleproducts.com" },
  { name: "Nestlé", domain: "nestle.in" },
  { name: "Tata Tea", domain: "tatatea.com" },
  { name: "Brooke Bond", domain: "brookebond.in" },
];

function BrandLogo({ name, domain }: { name: string; domain: string }) {
  return (
    <div className="flex h-14 min-w-[125px] items-center justify-center px-5 sm:min-w-[150px]">
      <img
        src={`https://cdn.brandfetch.io/domain/${domain}/theme/dark/logo.png?c=${CLIENT_ID}`}
        alt={name}
        loading="lazy"
        referrerPolicy="origin"
        className="max-h-9 max-w-[115px] object-contain sm:max-w-[135px]"
        onError={(event) => {
          event.currentTarget.style.display = "none";
          event.currentTarget.nextElementSibling?.classList.remove("hidden");
        }}
      />
      <span className="hidden whitespace-nowrap text-sm font-extrabold tracking-tight text-[#202124]">
        {name}
      </span>
    </div>
  );
}

export default function BrandMarquee() {
  return (
    <section
      aria-label="Grocery brands available at Rashid Mega Mart"
      className="relative overflow-hidden border-y border-[#800020]/10 bg-[#FAF7EF] py-5 sm:py-6"
    >
      <div className="mx-auto mb-4 flex items-center justify-center gap-3 px-4">
        <span className="h-px w-7 bg-[#800020]/25" />
        <p className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-[#800020]/70 sm:text-[11px]">
          Brands you know & trust
        </p>
        <span className="h-px w-7 bg-[#800020]/25" />
      </div>

      <div className="group flex overflow-hidden">
        <div className="flex w-max shrink-0 animate-[brand-marquee_42s_linear_infinite] items-center group-hover:[animation-play-state:paused]">
          {[...brands, ...brands].map((brand, index) => (
            <div key={`${brand.name}-${index}`} className="flex items-center">
              <BrandLogo {...brand} />
              <span className="h-5 w-px bg-[#800020]/10" />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes brand-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          div {
            animation-play-state: paused !important;
          }
        }
      `}</style>
    </section>
  );
}
