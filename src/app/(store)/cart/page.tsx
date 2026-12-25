"use client";

import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { groceryKits } from "@/data/kits";

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN")}`;

export default function CartPage() {
  const {
    items,
    hydrated,
    subtotal,
    itemCount,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!hydrated) {
    return (
      <main className="min-h-[65vh] bg-[#FAF7EF] px-4 py-16">
        <div className="mx-auto max-w-5xl animate-pulse">
          <div className="h-8 w-40 rounded bg-[#E9E2D5]" />
          <div className="mt-8 h-40 rounded-2xl bg-white" />
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center bg-[#FAF7EF] px-4 py-14">
        <div className="w-full max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#168447]">
            <ShoppingBag size={35} strokeWidth={1.6} />
          </div>

          <h1 className="mt-6 text-2xl font-extrabold text-[#202124]">
            Your cart is empty
          </h1>

          <p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#686868]">
            You haven&apos;t added any grocery kits yet. Explore our kits and find
            the essentials for your home.
          </p>

          <Link
            href="/kits"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-[#168447] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#106B38]"
          >
            <ShoppingCart size={17} />
            Explore Grocery Kits
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF7EF] px-4 py-5 pb-12 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/kits"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#686868] transition hover:text-[#168447]"
        >
          <ArrowLeft size={17} />
          Continue shopping
        </Link>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#168447]">
              Rashid Mega Mart
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#202124] sm:text-4xl">
              Your Cart
            </h1>
          </div>

          <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-[#686868]">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="mt-5 grid items-start gap-4 sm:gap-6 lg:grid-cols-[1fr_340px]">
          <section className="space-y-3">
            {items.map((cartItem) => {
              const kit = groceryKits.find(
                (entry) => entry.id === cartItem.kitId
              );

              if (!kit) return null;

              return (
                <article
                  key={cartItem.kitId}
                  className="rounded-2xl border border-[#E9E2D5] bg-white p-3.5 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h2 className="text-base font-extrabold text-[#202124]">
                        {kit.name}
                      </h2>
                      <p className="mt-1 text-sm text-[#686868]">
                        {kit.items.length} grocery essentials
                      </p>
                      <p className="mt-3 text-lg font-extrabold text-[#800020]">
                        {formatPrice(kit.price)}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center rounded-xl border border-[#E9E2D5]">
                        <button
                          type="button"
                          aria-label={`Decrease ${kit.name} quantity`}
                          onClick={() =>
                            updateQuantity(
                              kit.id,
                              cartItem.quantity - 1
                            )
                          }
                          className="flex h-10 w-10 items-center justify-center text-[#202124] transition hover:bg-[#FAF7EF]"
                        >
                          <Minus size={15} />
                        </button>

                        <span className="min-w-8 text-center text-sm font-bold text-[#202124]">
                          {cartItem.quantity}
                        </span>

                        <button
                          type="button"
                          aria-label={`Increase ${kit.name} quantity`}
                          onClick={() =>
                            updateQuantity(
                              kit.id,
                              cartItem.quantity + 1
                            )
                          }
                          className="flex h-10 w-10 items-center justify-center text-[#168447] transition hover:bg-[#F0F7F0]"
                        >
                          <Plus size={15} />
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${kit.name} from cart`}
                        onClick={() => removeItem(kit.id)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-[#800020] transition hover:bg-[#FFF0F0]"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F0ECE4] pt-3">
                    <span className="text-xs font-medium text-[#686868]">
                      Item total
                    </span>
                    <span className="text-sm font-extrabold text-[#202124]">
                      {formatPrice(kit.price * cartItem.quantity)}
                    </span>
                  </div>
                </article>
              );
            })}
          </section>

          <aside className="rounded-2xl border border-[#E9E2D5] bg-white p-5 lg:sticky lg:top-24">
            <h2 className="text-lg font-extrabold text-[#202124]">
              Order Summary
            </h2>

            <div className="mt-5 flex justify-between text-sm text-[#686868]">
              <span>Items ({itemCount})</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="mt-4 flex justify-between border-t border-[#E9E2D5] pt-4">
              <span className="font-bold text-[#202124]">Subtotal</span>
              <span className="text-xl font-extrabold text-[#800020]">
                {formatPrice(subtotal)}
              </span>
            </div>

            <p className="mt-3 text-xs leading-5 text-[#686868]">
              Delivery charges, if applicable, will be confirmed before order
              approval.
            </p>

            <Link
              href="/checkout"
              className="mt-6 flex w-full items-center justify-center rounded-xl bg-[#168447] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#106B38]"
            >
              Proceed to Checkout
            </Link>

            <p className="mt-3 text-center text-[11px] text-[#686868]">
              Your order will be confirmed after approval.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}


