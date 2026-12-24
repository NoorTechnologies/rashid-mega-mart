"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function KitDetailActions({ kitId }: { kitId: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(kitId);
    setAdded(true);
  }

  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      <button
        type="button"
        onClick={handleAdd}
        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#168447] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#106B38] active:scale-[0.98]"
      >
        {added ? <Check size={18} /> : <ShoppingCart size={18} />}
        {added ? "Added to Cart" : "Add to Cart"}
      </button>
      <Link
        href="/cart"
        className="flex min-h-12 items-center justify-center rounded-xl border border-[#800020] px-5 py-3 text-sm font-bold text-[#800020] transition hover:bg-[#800020] hover:text-white"
      >
        View Cart
      </Link>
    </div>
  );
}
