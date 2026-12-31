import type { Metadata } from "next";
import BookingClient from "@/components/BookingClient";

export const metadata: Metadata = {
  title: "Book Pick-up & Delivery | Rashid Mega Mart",
  description:
    "Book your grocery kit for local pick-up at Ghoghar, Rewa or free doorstep delivery up to 5 KM.",
};

type PageProps = {
  searchParams: Promise<{ kit?: string }>;
};

export default async function BookingPage({ searchParams }: PageProps) {
  const { kit } = await searchParams;

  return (
    <main className="min-h-screen overflow-hidden bg-[#FAF7EF] px-4 pb-12 pt-5 text-[#202124] sm:px-6 sm:pt-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-5 max-w-2xl">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#168447]">
            Easy ordering · Ghoghar, Rewa
          </p>
          <h1 className="mt-1 text-[clamp(2rem,6vw,3.5rem)] font-black leading-[1.02] tracking-[-0.055em] text-[#800020]">
            Pick-up or Delivery<span className="text-[#F7C928]">.</span>
          </h1>
          <p className="mt-2 max-w-xl text-[12px] leading-relaxed text-[#686868] sm:text-sm">
            Book your grocery kit in a few simple steps. Choose local pick-up or request free doorstep delivery up to 5 KM.
          </p>
        </div>

        <BookingClient initialKitId={kit || ""} />
      </div>
    </main>
  );
}