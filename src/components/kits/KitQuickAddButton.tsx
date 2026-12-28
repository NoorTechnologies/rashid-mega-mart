"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function KitQuickAddButton({ kitId }: { kitId: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleAdd = () => {
    addItem(kitId);
    setAdded(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleAdd}
      aria-live="polite"
      className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-3 py-3 text-xs font-extrabold text-white transition-all active:scale-[0.98] ${
        added ? "bg-[#106B38]" : "bg-[#168447] hover:bg-[#106B38]"
      }`}
    >
      {added ? <Check size={14} /> : <ShoppingCart size={14} />}
      {added ? "Added" : "Add to Cart"}
    </button>
  );
}
