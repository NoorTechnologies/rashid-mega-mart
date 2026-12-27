import Link from "next/link";
import { ArrowUpRight, Gift, ShieldCheck, Tag, Users } from "lucide-react";
import {
  FIRST_ORDER_OFFER_DISCOUNT,
  FIRST_ORDER_OFFER_MIN_SUBTOTAL,
} from "@/lib/offers";

export const metadata = {
  title: "Offers & Refer | Rashid Mega Mart",
  description:
    "First-order savings and Padosi Parchi refer-and-earn details for Rashid Mega Mart, Ghoghar, Rewa.",
};

export default function OfferPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 text-[#202124] sm:px-6">
      <section className="overflow-hidden rounded-[28px] border border-[#202124]/12 bg-[#FAF7EF]">
        <div className="border-b border-[#202124]/10 px-6 py-7 sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#800020]/20 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#800020]">
            <Tag size={13} />
            <span>Store Offer &amp; Refer</span>
          </div>

          <h1 className="mt-4 text-3xl font-black tracking-tight text-[#202124] sm:text-4xl">
            ₹{FIRST_ORDER_OFFER_DISCOUNT} off above ₹{FIRST_ORDER_OFFER_MIN_SUBTOTAL}.
          </h1>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#5f6368]">
            Simple, honest savings for Ghoghar, Rewa households. Share your neighbor note, order dry staples &amp; kits, and let the store confirm final eligibility on WhatsApp.
          </p>
        </div>

        <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
          <div className="rounded-2xl border border-[#202124]/10 bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#168447]">
              <Gift size={15} />
              <span>First Order</span>
            </div>
            <h2 className="mt-2.5 text-lg font-extrabold text-[#202124]">
              ₹{FIRST_ORDER_OFFER_DISCOUNT} welcome relief
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5f6368]">
              Eligible on qualifying first orders from ₹{FIRST_ORDER_OFFER_MIN_SUBTOTAL} subtotal. Verified directly by Rashid Mega Mart before dispatch.
            </p>
          </div>

          <div className="rounded-2xl border border-[#202124]/10 bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#800020]">
              <Users size={15} />
              <span>Refer &amp; Earn · Padosi Parchi</span>
            </div>
            <h2 className="mt-2.5 text-lg font-extrabold text-[#202124]">
              Pass the parchi, keep it simple
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#5f6368]">
              Share code <span className="rounded bg-[#FAF7EF] px-1.5 py-0.5 font-mono text-xs font-bold text-[#202124]">RASHID50</span> with a neighbor in Ghoghar. Store confirms referral terms on WhatsApp.
            </p>
          </div>
        </div>

        <div className="px-6 pb-7 sm:px-8 sm:pb-8">
          <div className="flex items-start gap-3 rounded-2xl border border-[#168447]/20 bg-white/90 px-4 py-3.5 text-xs leading-relaxed text-[#202124]">
            <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#168447]" />
            <span>
              Free delivery up to 5 km in Ghoghar, Rewa · Cash or UPI on delivery · No fake timers or auto-applied claims.
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href="/kits"
              className="inline-flex h-11 items-center gap-1.5 rounded-full bg-[#168447] px-5 text-sm font-bold text-white transition-colors hover:bg-[#106B38]"
            >
              <span>Pack a kit</span>
              <ArrowUpRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-full border border-[#202124]/15 bg-white px-5 text-sm font-bold text-[#202124] transition-colors hover:border-[#800020] hover:text-[#800020]"
            >
              Ask on WhatsApp / Contact
            </Link>
          </div>
        </div>
      </section>
      {/* Official Technology Partner Banner */}
      <section aria-label="Official Technology Partner" className="mt-6 sm:mx-auto sm:mt-10 sm:max-w-6xl sm:px-4">
        <div className="overflow-hidden border-y border-[#800020]/15 bg-[#FAF7EF] shadow-sm sm:rounded-2xl sm:border">
          <img
            src="/images/tech-partner-banner.png"
            alt="Rashid Mega Mart Official Technology Partner — Al Noor Technologies, Rewa, MP"
            loading="lazy"
            className="block min-h-[210px] w-full object-cover object-center sm:min-h-0 sm:h-auto"
          />
        </div>
      </section>
    </main>
  );
}
