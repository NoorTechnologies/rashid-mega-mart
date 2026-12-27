"use client";

import { useEffect, useMemo, useState } from "react";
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
import { getFirstOrderOfferStatus } from "@/lib/offers";

type RemovedEntry = {
  key: string;
  kit: GroceryKit;
  quantity: number;
};

function getItemKey(item: Record<string, unknown>, index: number): string {
  const candidate = item.kitId ?? item.slug ?? item.kitSlug ?? item.id;
  return typeof candidate === "string" && candidate.length > 0
    ? candidate
    : `item-${index}`;
}

function resolveKit(
  item: Record<string, unknown>,
  key: string
): GroceryKit | undefined {
  const rawSlug =
    typeof item.kitId === "string" ? item.kitId : typeof item.slug === "string" ? item.slug : key;

  return groceryKits.find(
    (k) => k.slug === rawSlug || k.id === rawSlug || k.name === item.name
  );
}

export default function CartPage() {
  const { items, addItem, updateQuantity, removeItem } = useCart();
  const [openKeys, setOpenKeys] = useState<Record<string, boolean>>({});
  const [removedEntry, setRemovedEntry] = useState<RemovedEntry | null>(null);

  const normalizedItems = useMemo(() => {
    return items
      .map((raw, index) => {
        const record = raw as unknown as Record<string, unknown>;
        const key = getItemKey(record, index);
        const kit = resolveKit(record, key);
        const quantity =
          typeof record.quantity === "number" && record.quantity > 0
            ? record.quantity
            : 1;
        if (!kit) return null;
        return { key, kit, quantity };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [items]);

  const subtotal = normalizedItems.reduce(
    (sum, entry) => sum + entry.kit.price * entry.quantity,
    0
  );
  const totalCount = normalizedItems.reduce(
    (sum, entry) => sum + entry.quantity,
    0
  );
  const offer = getFirstOrderOfferStatus(subtotal);

  useEffect(() => {
    if (!removedEntry) return;
    const timer = window.setTimeout(() => setRemovedEntry(null), 6000);
    return () => window.clearTimeout(timer);
  }, [removedEntry]);

  const toggleInside = (key: string) => {
    setOpenKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleRemove = (entry: RemovedEntry) => {
    setRemovedEntry(entry);
    removeItem(entry.key);
  };

  const handleUndo = () => {
    if (!removedEntry) return;
    for (let i = 0; i < removedEntry.quantity; i += 1) {
      addItem(removedEntry.kit.id);
    }
    setRemovedEntry(null);
  };

  return (
    <section className="min-h-screen bg-[#FAF7EF] px-4 pb-28 pt-6 text-[#202124] sm:px-6 sm:pb-16 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* 1. Offer strip on top */}
        <div className="rounded-2xl border border-[#800020]/20 bg-white px-4 py-3 text-xs font-medium text-[#202124] sm:text-sm">
          <span className="font-bold text-[#800020]">Offer:</span> ₹
          {offer.discount} off your first order above ₹
          {offer.minSubtotal.toLocaleString("en-IN")}. Verified by the store at
          confirmation.
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <h1 className="text-2xl font-black tracking-tight text-[#202124] sm:text-3xl">
            Your Cart
          </h1>
          <Link
            href="/kits"
            className="text-sm font-semibold text-[#168447] hover:text-[#106B38]"
          >
            + Add more kits
          </Link>
        </div>

        {/* 2. Progress bar */}
        <div className="rounded-2xl border border-[#E5DEC9] bg-white p-4">
          <div className="flex items-center justify-between gap-3 text-xs sm:text-sm">
            {offer.eligible ? (
              <span className="font-bold text-[#168447]">
                Eligible for ₹{offer.discount} first-order offer (verified at
                confirmation)
              </span>
            ) : (
              <span className="font-medium text-[#202124]">
                Add ₹{offer.remaining.toLocaleString("en-IN")} more to get ₹
                {offer.discount} off
              </span>
            )}
            <span className="shrink-0 font-semibold text-[#686868]">
              ₹{subtotal.toLocaleString("en-IN")} / ₹
              {offer.minSubtotal.toLocaleString("en-IN")}
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE9D8]">
            <div
              className="h-full rounded-full bg-[#168447] transition-all duration-300"
              style={{ width: `${offer.progressPercent}%` }}
            />
          </div>
        </div>

        {/* 6. Undo banner after removing an item */}
        {removedEntry && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#168447]/30 bg-[#168447]/10 px-4 py-3 text-sm text-[#106B38]">
            <span>Removed {removedEntry.kit.name}.</span>
            <button
              type="button"
              onClick={handleUndo}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#168447] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#106B38]"
            >
              <RotateCcw size={14} />
              Undo
            </button>
          </div>
        )}

        {normalizedItems.length === 0 ? (
          <div className="rounded-2xl border border-[#E5DEC9] bg-white p-8 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#800020]" />
            <h2 className="mt-3 text-lg font-bold">Your cart is empty</h2>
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
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              {normalizedItems.map(({ key, kit, quantity }) => {
                const isOpen = !!openKeys[key];

                return (
                  <article
                    key={key}
                    className="rounded-2xl border border-[#E5DEC9] bg-white p-4"
                  >
                    <div className="flex gap-3.5">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#EFE9D8] bg-[#FAF7EF]">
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
                            onClick={() => handleRemove({ key, kit, quantity })}
                            aria-label={`Remove ${kit.name}`}
                            className="rounded-lg p-1.5 text-[#686868] hover:bg-[#FAF7EF] hover:text-[#800020]"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        <p className="mt-0.5 text-sm font-semibold text-[#800020]">
                          ₹{(kit.price * quantity).toLocaleString("en-IN")}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                          <div className="inline-flex items-center rounded-xl border border-[#DCD4C0] bg-[#FAF7EF]">
                            <button
                              type="button"
                              onClick={() =>
                                quantity <= 1
                                  ? handleRemove({ key, kit, quantity })
                                  : updateQuantity(key, quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="flex h-9 w-9 items-center justify-center text-[#202124]"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="min-w-8 text-center text-sm font-bold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(key, quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-9 w-9 items-center justify-center text-[#202124]"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          {kit.items.length > 0 && (
                            <button
                              type="button"
                              onClick={() => toggleInside(key)}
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
                      <ul className="mt-3 grid grid-cols-1 gap-1.5 border-t border-[#EFE9D8] pt-3 text-xs text-[#55534D] sm:grid-cols-2">
                        {kit.items.map((entry) => (
                          <li
                            key={`${key}-${entry.name}-${entry.quantity}`}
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

            {/* Order Summary (no duplicate amount) */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E5DEC9] bg-white p-5">
                <h2 className="text-lg font-bold text-[#202124]">
                  Order Summary
                </h2>

                <div className="mt-4 flex items-center justify-between border-t border-[#EFE9D8] pt-4 text-sm">
                  <span className="text-[#686868]">
                    Subtotal ({totalCount} {totalCount === 1 ? "kit" : "kits"})
                  </span>
                  <span className="text-lg font-black text-[#202124]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <p className="mt-3 rounded-xl bg-[#FAF7EF] px-3 py-2.5 text-xs font-medium text-[#202124]">
                  {offer.eligible
                    ? `First-order offer: ₹${offer.discount} off — verified by the store at confirmation.`
                    : `Add ₹${offer.remaining.toLocaleString("en-IN")} more to qualify for ₹${offer.discount} off first order.`}
                </p>

                <Link
                  href="/checkout"
                  className="mt-5 flex min-h-12 w-full items-center justify-center rounded-xl bg-[#168447] px-5 text-sm font-bold text-white transition hover:bg-[#106B38]"
                >
                  Proceed to Checkout
                </Link>

                <p className="mt-4 text-xs leading-5 text-[#686868]">
                  Free delivery up to 5 KM · COD / UPI on delivery · Owner
                  confirms on WhatsApp.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>

      {/* Mobile fixed bottom bar */}
      {normalizedItems.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5DEC9] bg-[#FAF7EF]/95 px-4 py-3 backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-medium text-[#686868]">Subtotal</p>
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
