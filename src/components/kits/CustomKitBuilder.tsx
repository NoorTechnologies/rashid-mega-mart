"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { groceryKits } from "@/data/kits";

type SelectedItem = {
  quantity: string;
  count: number;
};

export default function CustomKitBuilder() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Record<string, SelectedItem>>({});

  const products = useMemo(() => {
    const productMap = new Map<string, { name: string; quantities: string[] }>();

    groceryKits.forEach((kit) => {
      kit.items.forEach((item) => {
        const name = item.name.trim();
        const key = name.toLowerCase();
        const quantity = String(item.quantity ?? "");

        if (!productMap.has(key)) {
          productMap.set(key, { name, quantities: [] });
        }

        const product = productMap.get(key)!;

        if (quantity && !product.quantities.includes(quantity)) {
          product.quantities.push(quantity);
        }
      });
    });

    return Array.from(productMap.values()).sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const selectedItems = products.filter(
    (product) => selected[product.name.toLowerCase()]
  );

  const totalItems = selectedItems.reduce(
    (total, product) =>
      total + selected[product.name.toLowerCase()].count,
    0
  );

  function addItem(name: string, quantity: string) {
    const key = name.toLowerCase();

    setSelected((previous) => ({
      ...previous,
      [key]: previous[key]
        ? { ...previous[key], count: previous[key].count + 1 }
        : { quantity, count: 1 },
    }));
  }

  function updateCount(name: string, change: number) {
    const key = name.toLowerCase();

    setSelected((previous) => {
      const current = previous[key];
      if (!current) return previous;

      const nextCount = current.count + change;

      if (nextCount <= 0) {
        const updated = { ...previous };
        delete updated[key];
        return updated;
      }

      return {
        ...previous,
        [key]: { ...current, count: nextCount },
      };
    });
  }

  function updateQuantity(name: string, quantity: string) {
    const key = name.toLowerCase();

    setSelected((previous) => ({
      ...previous,
      [key]: { ...previous[key], quantity },
    }));
  }

  function sendWhatsAppOrder() {
    const lines = selectedItems.map((product) => {
      const item = selected[product.name.toLowerCase()];
      return `• ${product.name} — ${item.quantity} × ${item.count}`;
    });

    const message = [
      "Hello Rashid Mega Mart!",
      "",
      "I want to create my own grocery kit.",
      "",
      ...lines,
      "",
      `Total selected packs: ${totalItems}`,
      "",
      "Please confirm availability and final price.",
    ].join("\n");

    window.open(
      `https://wa.me/918962531603?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF7EF] text-[#202124]">
      <section className="border-b border-[#202124]/10 bg-[#F5F0E6]">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
          <Link
            href="/kits"
            className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-[#686868] transition hover:text-[#800020]"
          >
            <ArrowLeft size={15} />
            Back to grocery kits
          </Link>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#800020]">
                Made around your needs
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                Build your <span className="text-[#800020]">own kit.</span>
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#686868]">
                Pick the grocery essentials you need. We&apos;ll help you put
                together your custom grocery kit.
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-full border border-[#800020]/15 bg-white px-4 py-2 text-xs font-bold">
              <ShoppingBag size={16} className="text-[#800020]" />
              {totalItems} items selected
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-9 lg:px-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold">Choose your essentials</h2>
            <p className="mt-1 text-xs text-[#686868]">
              Select products and adjust quantities as needed.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#888]"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search grocery items..."
              className="h-11 w-full rounded-xl border border-[#202124]/10 bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-[#999] focus:border-[#800020]"
            />
          </div>
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[1fr_320px]">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3 xl:grid-cols-4">
            {filteredProducts.map((product) => {
              const key = product.name.toLowerCase();
              const item = selected[key];

              return (
                <article
                  key={key}
                  className={`flex min-h-[76px] flex-row items-center gap-3 rounded-xl border bg-white p-2.5 transition sm:min-h-[158px] sm:flex-col sm:items-stretch sm:gap-0 sm:rounded-2xl sm:p-3 ${
                    item
                      ? "border-[#800020]/40 shadow-[0_4px_18px_rgba(128,0,32,0.07)]"
                      : "border-[#202124]/[0.08] hover:border-[#800020]/25"
                  }`}
                >
                  <div className="mb-0 flex shrink-0 flex-col items-center justify-center gap-1 sm:mb-3 sm:flex-row sm:items-start sm:justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg sm:h-8 sm:w-8 bg-[#F5F0E6] text-[#800020]">
                      <ShoppingBag size={16} />
                    </span>
                    {item && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#168447] text-white">
                        <Check size={13} />
                      </span>
                    )}
                  </div>

                  <h3 className="min-w-0 flex-1 text-sm font-bold leading-5 sm:flex-none">
                    {product.name}
                  </h3>

                  <div className="ml-auto w-[112px] shrink-0 pt-0 sm:ml-0 sm:w-auto sm:pt-4">
                    {item ? (
                      <div className="space-y-1.5 sm:space-y-2">
                        {product.quantities.length > 1 ? (
                          <select
                            value={item.quantity}
                            onChange={(event) =>
                              updateQuantity(product.name, event.target.value)
                            }
                            className="h-8 w-full rounded-lg border border-[#202124]/10 bg-[#FAF7EF] px-2 text-xs outline-none"
                            aria-label={`Pack size for ${product.name}`}
                          >
                            {product.quantities.map((quantity) => (
                              <option key={quantity} value={quantity}>
                                {quantity}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <p className="text-[11px] text-[#686868]">
                            {item.quantity || "Quantity to confirm"}
                          </p>
                        )}

                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => updateCount(product.name, -1)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg sm:h-8 sm:w-8 border border-[#202124]/10 hover:bg-[#F5F0E6]"
                            aria-label={`Remove one ${product.name}`}
                          >
                            {item.count === 1 ? (
                              <Trash2 size={14} />
                            ) : (
                              <Minus size={14} />
                            )}
                          </button>

                          <span className="text-sm font-extrabold tabular-nums">
                            {item.count}
                          </span>

                          <button
                            type="button"
                            onClick={() => updateCount(product.name, 1)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg sm:h-8 sm:w-8 bg-[#800020] text-white hover:bg-[#650019]"
                            aria-label={`Add one ${product.name}`}
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          addItem(
                            product.name,
                            product.quantities[0] || "To confirm"
                          )
                        }
                        className="flex h-9 w-full items-center justify-center gap-1 rounded-lg px-1 text-[11px] sm:gap-1.5 sm:px-2 sm:text-xs bg-[#F5F0E6] text-xs font-bold text-[#800020] transition hover:bg-[#800020] hover:text-white"
                      >
                        <Plus size={14} />
                        Add item
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="h-fit rounded-2xl border border-[#202124]/10 bg-white p-4 sm:p-5 lg:sticky lg:top-24">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-extrabold">Your custom kit</h2>
              <span className="rounded-full bg-[#F5F0E6] px-2.5 py-1 text-[10px] font-bold text-[#800020]">
                {selectedItems.length} products
              </span>
            </div>

            {selectedItems.length === 0 ? (
              <div className="rounded-xl bg-[#FAF7EF] px-4 py-7 text-center">
                <ShoppingBag
                  size={25}
                  className="mx-auto mb-2 text-[#800020]/50"
                />
                <p className="text-sm font-bold">Your kit is empty</p>
                <p className="mt-1 text-xs text-[#777]">
                  Add grocery essentials to get started.
                </p>
              </div>
            ) : (
              <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1">
                {selectedItems.map((product) => {
                  const item = selected[product.name.toLowerCase()];

                  return (
                    <div
                      key={product.name}
                      className="flex items-start justify-between gap-3 border-b border-[#202124]/[0.07] pb-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold">{product.name}</p>
                        <p className="mt-1 text-[11px] text-[#777]">
                          {item.quantity} · Qty {item.count}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateCount(product.name, -item.count)}
                        className="rounded-md p-1.5 text-[#888] transition hover:bg-red-50 hover:text-red-600"
                        aria-label={`Remove ${product.name}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-4 border-t border-[#202124]/10 pt-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#686868]">
                  Final price
                </span>
                <span className="text-sm font-extrabold text-[#800020]">
                  To be confirmed
                </span>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-[#777]">
                Our team will confirm product availability and the final price
                with you on WhatsApp.
              </p>

              <button
                type="button"
                onClick={sendWhatsAppOrder}
                disabled={selectedItems.length === 0}
                className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#800020] px-4 text-sm font-bold text-white transition hover:bg-[#650019] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Image
                  src="/Whatsapp-3d.svg"
                  alt=""
                  width={21}
                  height={21}
                  className="object-contain"
                />
                Send kit on WhatsApp
                <ArrowRight size={16} />
              </button>

              <p className="mt-3 text-center text-[10px] text-[#888]">
                No online payment required
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}