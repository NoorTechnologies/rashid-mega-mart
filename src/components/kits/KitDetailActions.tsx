"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface CartItemLike {
  id?: string;
  kitId?: string;
  quantity?: number;
}

interface CartContextLike {
  addItem: (kitId: string) => void;
  items?: CartItemLike[];
  totalItems?: number;
  updateQuantity?: (id: string, quantity: number) => void;
}

export default function KitDetailActions({ kitId }: { kitId: string }) {
  const cart = useCart() as unknown as CartContextLike;
  const { addItem, items, totalItems, updateQuantity } = cart;

  const containerRef = useRef<HTMLDivElement>(null);
  const addBtnRef = useRef<HTMLButtonElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const resetTimerRef = useRef<number | null>(null);

  const [added, setAdded] = useState(false);

  const existingItem = items?.find(
    (entry) => entry.id === kitId || entry.kitId === kitId
  );
  const currentQty = existingItem?.quantity ?? 0;

  const cartCount =
    typeof totalItems === "number"
      ? totalItems
      : (items?.reduce((sum, entry) => sum + (entry.quantity ?? 1), 0) ?? 0);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !iconRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        iconRef.current,
        { scale: 0.72, rotate: added ? -18 : 12, opacity: 0.6 },
        {
          scale: 1,
          rotate: 0,
          opacity: 1,
          duration: 0.28,
          ease: "back.out(2.2)",
          clearProps: "transform,opacity",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [added]);

  function handlePressDown() {
    if (added) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !addBtnRef.current) return;

    gsap.to(addBtnRef.current, {
      scale: 0.975,
      duration: 0.1,
      ease: "power2.out",
      overwrite: "auto",
    });
  }

  function handlePressRelease() {
    if (!addBtnRef.current) return;
    gsap.to(addBtnRef.current, {
      scale: 1,
      duration: 0.22,
      ease: "power2.out",
      overwrite: "auto",
    });
  }

  function handleAdd() {
    if (added) return;

    if (existingItem && currentQty > 0 && typeof updateQuantity === "function") {
      updateQuantity(existingItem.id ?? kitId, currentQty + 1);
    } else {
      addItem(kitId);
    }

    setAdded(true);

    if (addBtnRef.current) {
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (!prefersReduced) {
        gsap.fromTo(
          addBtnRef.current,
          { scale: 0.985 },
          {
            scale: 1,
            duration: 0.34,
            ease: "elastic.out(1, 0.55)",
            clearProps: "transform",
          }
        );
      }
    }

    if (resetTimerRef.current) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      setAdded(false);
    }, 2000);
  }

  const buttonLabel = added
    ? "Added to Cart"
    : currentQty > 0
      ? `Add Another (${currentQty} in cart)`
      : "Add to Cart";

  return (
    <div ref={containerRef} className="mt-6 space-y-2.5">
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          ref={addBtnRef}
          type="button"
          onClick={handleAdd}
          onPointerDown={handlePressDown}
          onPointerUp={handlePressRelease}
          onPointerLeave={handlePressRelease}
          onPointerCancel={handlePressRelease}
          disabled={added}
          aria-live="polite"
          aria-busy={added}
          aria-label={
            added
              ? "Added to cart"
              : currentQty > 0
                ? `Add another kit to cart, ${currentQty} currently in cart`
                : "Add kit to cart"
          }
          className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#168447] ${
            added
              ? "cursor-default bg-[#106B38] ring-1 ring-[#168447]/40"
              : "bg-[#168447] hover:bg-[#106B38]"
          }`}
        >
          <span ref={iconRef} className="inline-flex items-center justify-center">
            {added ? <Check size={18} strokeWidth={2.5} /> : <ShoppingCart size={18} />}
          </span>
          <span>{buttonLabel}</span>
        </button>

        <Link
          href="/cart"
          aria-label={
            cartCount > 0 ? `View cart with ${cartCount} items` : "View cart"
          }
          className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020] ${
            cartCount > 0
              ? "border-[#800020] bg-[#800020]/8 text-[#800020] hover:bg-[#800020] hover:text-white"
              : "border-[#800020]/70 text-[#800020] hover:bg-[#800020] hover:text-white"
          }`}
        >
          <span>View Cart</span>
          {cartCount > 0 && (
            <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#800020] px-1.5 py-0.5 text-[11px] font-extrabold leading-none text-white">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      <p className="text-center text-xs font-medium text-[#5E5A54] sm:text-left">
        Free delivery up to 5 KM
      </p>
    </div>
  );
}