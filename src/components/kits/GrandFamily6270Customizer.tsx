"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Minus, Plus, Trash2, Languages } from "lucide-react";

const products = [
  { name: "Bullet Chawal (Bori)", quantity: "26 KG", price: 1665 },
  { name: "Sarso Tel (Do Phool)", quantity: "5 LITRE", price: 900 },
  { name: "Namak (Tata)", quantity: "2 PACKETS", price: 65 },
  { name: "Mirch (Taj)", quantity: "500 GM", price: 190 },
  { name: "Dhaniya (Taj)", quantity: "500 GM", price: 150 },
  { name: "Haldi", quantity: "500 GM", price: 170 },
  { name: "Maggi Family Pack", quantity: "1 PC", price: 55 },
  { name: "Dal", quantity: "5 KG", price: 700 },
  { name: "Jeera", quantity: "500 GM", price: 180 },
  { name: "Makhana", quantity: "250 GM", price: 240 },
  { name: "Kaju", quantity: "250 GM", price: 240 },
  { name: "Badam", quantity: "250 GM", price: 250 },
  { name: "Sabun (Nirma / Santoor 2 Set Bada)", quantity: "2 SETS", price: 164 },
  { name: "Shakkar", quantity: "5 KG", price: 300 },
  { name: "Badshahi Chai", quantity: "2 PACKETS", price: 240 },
  { name: "Shampoo (Dibba)", quantity: "1 PC", price: 70 },
  { name: "Handwash (Dettol)", quantity: "1 PC", price: 99 },
  { name: "Desi Ghee", quantity: "500 GM", price: 390 },
  { name: "Aman Hair Oil (Bada)", quantity: "1 PC", price: 250 },
  { name: "All Out Machine Set", quantity: "1 SET", price: 105 },
  { name: "Dettol Liquid", quantity: "1 PC", price: 45 },
];

const money = (value: number) =>
  `\u20B9${value.toLocaleString("en-IN")}`;

export default function GrandFamily6270Customizer() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [quantities, setQuantities] = useState<number[]>(products.map(() => 1));

  const total = useMemo(
    () => products.reduce(
      (sum, product, index) => sum + product.price * quantities[index],
      0
    ),
    [quantities]
  );

  const selectedCount = quantities.filter((value) => value > 0).length;
  const isHindi = language === "hi";

  function updateQuantity(index: number, next: number) {
    setQuantities((current) =>
      current.map((value, i) => i === index ? Math.max(0, next) : value)
    );
  }

  function sendOrder() {
    if (!selectedCount) return;

    const lines = products.flatMap((product, index) => {
      const count = quantities[index];
      if (!count) return [];

      return [
        product.name,
        `Quantity: ${product.quantity} x ${count}`,
        `Rate: ${money(product.price)} | Amount: ${money(product.price * count)}`,
      ];
    });

    const message = [
      "Namaste Rashid Mega Mart!",
      "I want to customize the Grand Family Provision Kit.",
      "",
      ...lines,
      "",
      `Item-wise Total: ${money(total)}`,
      `Kit MRP: ${money(6500)}`,
      `Kit Offer Price: ${money(6270)}`,
      `You Save: ${money(230)}`,
      "",
      "Please confirm availability and final order details.",
    ].join("\n");

    window.location.href =
      `https://wa.me/918962531603?text=${encodeURIComponent(message)}`;
  }

  return (
    <section className="my-4 overflow-hidden rounded-2xl border border-[#800020]/15 bg-[#FAF7EF] shadow-[0_8px_24px_rgba(32,33,36,0.05)]">
      <header className="bg-[#F7C928] px-3 py-3 text-[#202124] sm:px-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#800020]">
              {isHindi ? "अपना किट बनाएं" : "BUILD YOUR OWN KIT"}
            </p>
            <h2 className="mt-0.5 text-[18px] font-black leading-tight tracking-tight">
              {isHindi ? "अपना किट कस्टमाइज़ करें" : "Customize Your Kit"}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setLanguage(isHindi ? "en" : "hi")}
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#800020]/20 bg-[#FAF7EF] px-3 text-[10px] font-extrabold text-[#800020]"
          >
            <Languages size={13} />
            {isHindi ? "English" : "हिंदी"}
          </button>
        </div>
        <p className="mt-1.5 text-[10px] leading-relaxed text-[#202124]/75">
          {isHindi
            ? "मात्रा बदलें, सामान हटाएं और नया कुल मूल्य देखें।"
            : "Change quantities, remove items and see your updated item-wise total."}
        </p>
      </header>

      <div className="grid gap-2 p-2.5 sm:grid-cols-2 sm:p-3">
        {products.map((product, index) => {
          const count = quantities[index];
          const amount = product.price * count;

          return (
            <article
              key={product.name}
              className={`rounded-xl border p-2.5 transition-colors ${
                count > 0
                  ? "border-[#800020]/12 bg-white"
                  : "border-dashed border-[#999]/30 bg-[#f1eee7] opacity-65"
              }`}
            >
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-extrabold leading-snug text-[#202124]">
                    {product.name}
                  </p>
                  <p className="mt-1 text-[9px] font-semibold text-[#686868]">
                    {product.quantity}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <span className="inline-flex rounded-md bg-[#800020] px-2 py-1 text-[10px] font-black text-[#F7C928] shadow-[0_2px_0_#4d0013]">
                    RATE {money(product.price)}
                  </span>
                  <p className="mt-1 text-[10px] font-extrabold text-[#168447]">
                    TOTAL: {money(amount)}
                  </p>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-[#800020]/10 pt-2">
                <span className="text-[9px] font-bold text-[#686868]">
                  {isHindi ? "मात्रा" : "QUANTITY"}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => updateQuantity(index, count - 1)}
                    disabled={count === 0}
                    aria-label={`Decrease ${product.name}`}
                    className="grid size-7 place-items-center rounded-lg border border-[#800020]/15 bg-[#FAF7EF] text-[#800020] disabled:opacity-30"
                  >
                    <Minus size={13} />
                  </button>
                  <span className="min-w-6 text-center text-xs font-black tabular-nums">
                    {count}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(index, count + 1)}
                    aria-label={`Increase ${product.name}`}
                    className="grid size-7 place-items-center rounded-lg bg-[#168447] text-white"
                  >
                    <Plus size={13} />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateQuantity(index, 0)}
                    disabled={count === 0}
                    aria-label={`Remove ${product.name}`}
                    className="ml-0.5 grid size-7 place-items-center rounded-lg text-red-600 hover:bg-red-50 disabled:opacity-30"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <footer className="border-t border-[#800020]/10 bg-white px-3 py-3.5 sm:px-4">
        <div className="flex items-center justify-between text-[11px] text-[#686868]">
          <span>{isHindi ? "अधिकतम खुदरा मूल्य (MRP)" : "Maximum Retail Price (MRP)"}</span>
          <span className="font-bold line-through">{money(6500)}</span>
        </div>
        <div className="mt-2 flex items-center justify-between text-[12px]">
          <span className="font-bold text-[#202124]">
            {isHindi ? "किट ऑफर कीमत" : "Kit Offer Price"}
          </span>
          <span className="font-black text-[#168447]">{money(6270)}</span>
        </div>
        <div className="mt-1 flex items-center justify-between text-[11px] font-bold text-[#168447]">
          <span>{isHindi ? "आपकी बचत" : "You Save"}</span>
          <span>{money(230)}</span>
        </div>
        <div className="mt-3 border-t border-dashed border-black/10 pt-3">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-[#202124]">
                {isHindi ? "सामान का कुल मूल्य" : "Item-wise Total"}
              </p>
              <p className="mt-0.5 text-[10px] text-[#686868]">
                {selectedCount} / 21 {isHindi ? "सामान चुने गए" : "items selected"}
              </p>
            </div>
            <p className="text-2xl font-black tabular-nums text-[#800020]">
              {money(total)}
            </p>
          </div>
        </div>
        <p className="mt-3 text-[10px] leading-relaxed text-[#686868]">
          {isHindi
            ? "सामान का कुल मूल्य ऊपर दिए गए मूल रेट के अनुसार है। किट ऑफर कीमत ₹6,270 ही रहेगी।"
            : "Item-wise total uses the original item rates. Kit Offer Price remains ₹6,270, regardless of quantity changes."}
        </p>
        <button
          type="button"
          onClick={sendOrder}
          disabled={selectedCount === 0}
          className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#075b31] bg-gradient-to-b from-[#168447] to-[#106B38] px-4 py-3 text-xs font-extrabold text-white shadow-[0_4px_0_#084522,0_7px_12px_rgba(16,107,56,0.16)] transition hover:-translate-y-0.5 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Image src="/Whatsapp-3d.svg" alt="" width={20} height={20} className="size-5" />
          {isHindi ? "WhatsApp पर भेजें" : "Send on WhatsApp"}
        </button>
      </footer>
    </section>
  );
}