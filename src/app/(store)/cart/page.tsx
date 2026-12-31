"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  ChevronUp,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { groceryKits, type GroceryKit } from "@/data/kits";

type RemovedEntry = {
  kitId: string;
  kit: GroceryKit;
  quantity: number;
};

export default function CartPage() {
  const {
    items,
    hydrated,
    itemCount,
    subtotal,
    addItem,
    updateQuantity,
    removeItem,
  } = useCart();

  const [openKeys, setOpenKeys] = useState<Record<string, boolean>>({});
  const [removedEntry, setRemovedEntry] = useState<RemovedEntry | null>(null);

  const normalizedItems = items.flatMap((item) => {
    const kit = groceryKits.find((entry) => entry.id === item.kitId);

    if (!kit || !Number.isSafeInteger(item.quantity) || item.quantity < 1) {
      return [];
    }

    return [{ kitId: item.kitId, kit, quantity: item.quantity }];
  });

  useEffect(() => {
    if (!removedEntry) return;

    const timer = window.setTimeout(() => setRemovedEntry(null), 6000);

    return () => window.clearTimeout(timer);
  }, [removedEntry]);

  const toggleInside = (kitId: string) => {
    setOpenKeys((prev) => ({ ...prev, [kitId]: !prev[kitId] }));
  };

  const handleRemove = (entry: RemovedEntry) => {
    setRemovedEntry(entry);
    removeItem(entry.kitId);
  };

  const handleUndo = () => {
    if (!removedEntry) return;

    for (let i = 0; i < removedEntry.quantity; i += 1) {
      addItem(removedEntry.kitId);
    }

    setRemovedEntry(null);
  };

  if (!hydrated) {
    return (
      <section className="min-h-[65vh] bg-[#FAF7EF] px-4 py-12 text-[#202124]">
        <div className="mx-auto max-w-5xl">
          <div className="h-8 w-40 animate-pulse rounded-lg bg-[#E5DEC9]" />
          <div className="mt-6 h-36 animate-pulse rounded-2xl bg-white" />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#FAF7EF] px-3 pb-24 pt-3 text-[#202124] sm:px-5 sm:pb-12 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-3">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
            Your Cart
          </h1>

          <Link
            href="/kits"
            className="text-sm font-semibold text-[#168447] hover:text-[#106B38]"
          >
            + Add more kits
          </Link>
        </div>

        {removedEntry && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-xl border border-[#168447]/30 bg-[#168447]/10 px-4 py-3 text-sm text-[#106B38]"
          >
            <span>
              Removed {removedEntry.kit.name} ({removedEntry.quantity}).
            </span>

            <button
              type="button"
              onClick={handleUndo}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#168447] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#106B38]"
            >
              <RotateCcw size={14} />
              Undo
            </button>
          </div>
        )}

        {normalizedItems.length === 0 ? (
          <div className="rounded-2xl border border-[#E5DEC9] bg-white p-8 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#800020]" />

            <h2 className="mt-3 text-lg font-bold">
              Your cart is empty
            </h2>

            <p className="mt-1 text-sm text-[#686868]">
              Pick a weekly or monthly grocery kit to start your WhatsApp order.
            </p>

            <Link
              href="/kits"
              className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl bg-[#168447] px-6 text-sm font-bold text-white hover:bg-[#106B38]"
            >
              Browse Grocery Kits
            </Link>
          </div>
        ) : (
          <div className="grid gap-3 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-7">
              {normalizedItems.map(({ kitId, kit, quantity }) => {
                const isOpen = !!openKeys[kitId];

                return (
                  <article
                    key={kitId}
                    className="rounded-xl border border-[#E5DEC9] bg-white p-3"
                  >
                    <div className="flex gap-2.5">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#EFE9D8] bg-[#FAF7EF]">
                        <Image
                          src="/images/Rashid Mega Mart Grocery Bag.png"
                          alt={kit.name}
                          fill
                          sizes="64px"
                          className="object-contain p-1"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/kits/${kit.slug}`}
                            className="text-base font-bold text-[#202124] hover:text-[#800020]"
                          >
                            {kit.name}
                          </Link>

                          <button
                            type="button"
                            onClick={() =>
                              handleRemove({ kitId, kit, quantity })
                            }
                            aria-label={`Remove ${kit.name}`}
                            className="rounded-lg p-1.5 text-[#686868] hover:bg-[#FAF7EF] hover:text-[#800020]"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <p className="mt-0.5 text-sm font-semibold text-[#800020]">
                          ₹{(kit.price * quantity).toLocaleString("en-IN")}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-xl border border-[#DCD4C0] bg-[#FAF7EF]">
                            <button
                              type="button"
                              onClick={() =>
                                quantity <= 1
                                  ? handleRemove({ kitId, kit, quantity })
                                  : updateQuantity(kitId, quantity - 1)
                              }
                              aria-label={`Decrease ${kit.name} quantity`}
                              className="flex h-8 w-8 items-center justify-center text-[#202124]"
                            >
                              <Minus size={14} />
                            </button>

                            <span
                              aria-live="polite"
                              className="min-w-8 text-center text-sm font-bold"
                            >
                              {quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(kitId, quantity + 1)
                              }
                              aria-label={`Increase ${kit.name} quantity`}
                              className="flex h-8 w-8 items-center justify-center text-[#202124]"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          {kit.items.length > 0 && (
                            <button
                              type="button"
                              onClick={() => toggleInside(kitId)}
                              aria-expanded={isOpen}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#168447] hover:text-[#106B38]"
                            >
                              What&apos;s inside ({kit.items.length})
                              {isOpen ? (
                                <ChevronUp size={14} />
                              ) : (
                                <ChevronDown size={14} />
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {isOpen && (
                      <ul className="mt-2 grid grid-cols-1 gap-1 border-t border-[#EFE9D8] pt-3 text-xs text-[#55534D] sm:grid-cols-2">
                        {kit.items.map((entry) => (
                          <li
                            key={`${kitId}-${entry.name}-${entry.quantity}`}
                            className="flex items-center justify-between gap-2 rounded-lg bg-[#FAF7EF] px-2.5 py-1.5"
                          >
                            <span className="truncate">{entry.name}</span>
                            <span className="shrink-0 font-semibold text-[#202124]">
                              {entry.quantity}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </article>
                );
              })}
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-xl border border-[#E5DEC9] bg-white p-4">
                <h2 className="text-lg font-bold text-[#202124]">
                  Order Summary
                </h2>

                <div className="mt-3 flex items-center justify-between border-t border-[#EFE9D8] pt-4 text-sm">
                  <span className="text-[#686868]">
                    Subtotal ({itemCount} {itemCount === 1 ? "kit" : "kits"})
                  </span>

                  <span className="text-lg font-black text-[#202124]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <Link
                  href="/checkout"
                  className="mt-3 flex min-h-11 w-full items-center justify-center rounded-xl bg-[#168447] px-5 text-sm font-bold text-white transition hover:bg-[#106B38]"
                >
                  Proceed to Checkout
                </Link>

                <p className="mt-2 text-xs leading-4 text-[#686868]">
                  Free delivery up to 5 KM · COD / UPI on delivery · Owner
                  confirms on WhatsApp.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>

      <section className="mx-auto mt-5 w-full max-w-5xl overflow-hidden pb-3">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#168447]">
              More for your home
            </p>
            <h2 className="mt-1 text-lg font-black tracking-tight text-[#202124] sm:text-xl">
              You May Also Like
            </h2>
          </div>
          <Link
            href="/kits"
            className="shrink-0 text-xs font-bold text-[#800020] hover:underline"
          >
            View all kits →
          </Link>
        </div>

        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden pb-3 touch-pan-x overscroll-x-contain scroll-smooth [scrollbar-width:thin]">
          {groceryKits.map((kit) => (
            <Link
              key={kit.id}
              href={`/kits/${kit.slug}`}
              className="group w-[158px] shrink-0 snap-start overflow-hidden rounded-xl border border-[#E5DEC9] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#800020]/30 hover:shadow-md sm:w-[190px]"
            >
              <div className="relative flex h-28 items-center justify-center overflow-hidden bg-[#FAF7EF] p-3">
                <Image
                  src="/images/Rashid Mega Mart Grocery Bag.png"
                  alt={kit.name}
                  fill
                  sizes="190px"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-3">
                <h3 className="line-clamp-2 min-h-9 text-xs font-bold leading-4 text-[#202124]">
                  {kit.name}
                </h3>

                <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
                  <span className="text-sm font-black text-[#800020]">
                    ₹{kit.price.toLocaleString("en-IN")}
                  </span>

                  {typeof kit.mrp === "number" && kit.mrp > kit.price && (
                    <span className="text-[10px] font-medium text-[#8A877F] line-through">
                      ₹{kit.mrp.toLocaleString("en-IN")}
                    </span>
                  )}
                </div>

                {typeof kit.mrp === "number" && kit.mrp > kit.price && (
                  <p className="mt-1 inline-flex rounded-md bg-[#168447]/10 px-1.5 py-1 text-[10px] font-extrabold text-[#168447]">
                    You Save ₹{(kit.mrp - kit.price).toLocaleString("en-IN")}
                  </p>
                )}

                <p className="mt-1 text-[10px] font-medium text-[#686868]">
                  {kit.items.length} items
                </p>

                <span className="mt-3 flex min-h-8 items-center justify-center rounded-lg bg-[#800020] px-2 text-[11px] font-bold text-white transition group-hover:bg-[#650019]">
                  Explore Kit
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      {normalizedItems.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5DEC9] bg-[#FAF7EF]/95 px-3 py-2 backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium text-[#686868]">
                Subtotal
              </p>

              <p className="text-base font-black text-[#202124]">
                ₹{subtotal.toLocaleString("en-IN")}
              </p>
            </div>

            <Link
              href="/checkout"
              className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#168447] px-6 text-sm font-bold text-white hover:bg-[#106B38]"
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}