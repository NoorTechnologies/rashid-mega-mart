import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Package, ShieldCheck, Truck } from "lucide-react";
import { groceryKits } from "@/data/kits";
import KitDetailActions from "@/components/kits/KitDetailActions";

export function generateStaticParams() {
  return groceryKits.map((kit) => ({ slug: kit.slug }));
}

export default async function KitDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const kit = groceryKits.find((item) => item.slug === slug);

  if (!kit) notFound();

  return (
    <main className="min-h-screen bg-[#FAF7EF]">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:py-9">
        <Link href="/kits" className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#686868] hover:text-[#168447]">
          <ArrowLeft size={17} /> Back to Grocery Kits
        </Link>

        <div className="grid gap-4 sm:gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <section>
            <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:min-h-[390px] sm:p-8">
              <Image src="/images/logo.png" alt={kit.name} width={220} height={220} priority className="h-40 w-40 object-contain sm:h-52 sm:w-52" />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-white p-3 text-center">
                <Package className="mx-auto mb-1 text-[#168447]" size={19} />
                <span className="text-[11px] font-semibold text-[#202124]">Essential items</span>
              </div>
              <div className="rounded-xl bg-white p-3 text-center">
                <Truck className="mx-auto mb-1 text-[#168447]" size={19} />
                <span className="text-[11px] font-semibold text-[#202124]">Home delivery</span>
              </div>
              <div className="rounded-xl bg-white p-3 text-center">
                <ShieldCheck className="mx-auto mb-1 text-[#168447]" size={19} />
                <span className="text-[11px] font-semibold text-[#202124]">Order approval</span>
              </div>
            </div>
          </section>

          <section>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#168447]">Rashid Mega Mart · Grocery Kit</p>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#202124] sm:text-4xl">{kit.name}</h1>
            <p className="mt-3 text-sm leading-6 text-[#686868]">{kit.description}</p>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-[#800020]">₹{kit.price.toLocaleString("en-IN")}</span>
              <span className="text-xs text-[#686868]">Kit price</span>
            </div>

            <div className="mt-7 border-t border-[#E9E2D5] pt-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-[#202124]">What&apos;s inside this kit?</h2>
                <span className="rounded-full bg-[#E8F3E9] px-3 py-1 text-xs font-bold text-[#168447]">{kit.items.length} items</span>
              </div>

              <div className="divide-y divide-[#E9E2D5] rounded-xl border border-[#E9E2D5] bg-white px-4">
                {kit.items.map((item, index) => (
                  <div key={`${item.name}-${index}`} className="flex items-center justify-between gap-3 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5F1E8] text-xs font-bold text-[#686868]">{index + 1}</span>
                      <span className="text-sm font-semibold text-[#202124]">{item.name}</span>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-[#168447]">{item.quantity}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-5 text-[#686868]">Item availability and final order details will be confirmed before your order is approved.</p>
            </div>

            <KitDetailActions kitId={kit.id} />
          </section>
        </div>
      </div>
    </main>
  );
}

