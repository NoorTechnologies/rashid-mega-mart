"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Minus, Plus, Trash2, Languages } from "lucide-react";

const products = [
  { name: "Shakkar", hindi: "शक्कर", qty: "2 kg / 2 किलो", price: 120 },
  { name: "Kinki", hindi: "किन्की", qty: "5 kg / 5 किलो", price: 175 },
  { name: "Sarso Tel", hindi: "सरसों तेल", qty: "2 L / 2 लीटर", price: 420 },
  { name: "Refined Oil", hindi: "रिफाइंड तेल", qty: "1 L / 1 लीटर", price: 176 },
  { name: "Tata Namak", hindi: "टाटा नमक", qty: "1 kg / 1 किलो", price: 34 },
  { name: "Mirch", hindi: "मिर्च", qty: "100 g / 100 ग्राम", price: 45 },
  { name: "Dhaniya", hindi: "धनिया", qty: "100 g / 100 ग्राम", price: 30 },
  { name: "Haldi", hindi: "हल्दी", qty: "100 g / 100 ग्राम", price: 40 },
  { name: "Kapde Wali Sabun", hindi: "कपड़े धोने वाला साबुन", qty: "3 pcs / 3 पीस", price: 30 },
  { name: "Nahane Wali Sabun", hindi: "नहाने वाला साबुन", qty: "3 pcs / 3 पीस", price: 30 },
  { name: "Bartan Wali", hindi: "बर्तन धोने वाला साबुन", qty: "3 pcs / 3 पीस", price: 15 },
  { name: "Shampoo", hindi: "शैम्पू", qty: "1 patta / 1 पत्ता", price: 15 },
  { name: "Jeera", hindi: "जीरा", qty: "50 g / 50 ग्राम", price: 25 },
];

const money = (value: number) =>
  `\u20B9${value.toLocaleString("en-IN")}`;

export default function Kit1100Customizer() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [quantities, setQuantities] = useState<number[]>(products.map(() => 1));
  const isHindi = language === "hi";

  const total = useMemo(
    () => products.reduce(
      (sum, product, index) => sum + product.price * quantities[index],
      0
    ),
    [quantities]
  );

  const selectedCount = quantities.filter((quantity) => quantity > 0).length;

  function updateQuantity(index: number, next: number) {
    setQuantities((current) =>
      current.map((quantity, i) => i === index ? Math.max(0, next) : quantity)
    );
  }

  function sendOrder() {
    if (!selectedCount) return;

    const lines = products.flatMap((product, index) => {
      const quantity = quantities[index];
      if (!quantity) return [];

      return [
        `${product.name} (${product.hindi})`,
        `Quantity: ${product.qty} x ${quantity}`,
        `Rate: ${money(product.price)} | Amount: ${money(product.price * quantity)}`,
      ];
    });

    const message = [
      "Namaste Rashid Mega Mart!",
      "I want to customize Kit 1100.",
      "",
      ...lines,
      "",
      `Customized item total: ${money(total)}`,
      `Kit MRP: ${money(1155)}`,
      `Kit Offer Price: ${money(1100)}`,
      `Original Kit Saving: ${money(55)}`,
      "Please confirm availability and final customized price.",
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
            <h2 className="mt-0.5 text-[17px] font-black leading-tight">
              {isHindi ? "किट 1100 कस्टमाइज़ करें" : "Customize Kit 1100"}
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

        <p className="mt-1.5 text-[10px] text-[#202124]/75">
          {isHindi
            ? "मात्रा बदलें, सामान हटाएं और नया कुल मूल्य देखें।"
            : "Change quantities, remove items and see your updated total."}
        </p>
      </header>

      <div className="grid gap-2 p-2.5 sm:grid-cols-2 sm:p-3">
        {products.map((product, index) => {
          const quantity = quantities[index];
          const amount = product.price * quantity;

          return (
            <article
              key={product.name}
              className={`rounded-xl border p-2.5 ${
                quantity > 0
                  ? "border-[#800020]/12 bg-white"
                  : "border-dashed border-[#999]/30 bg-[#f1eee7] opacity-65"
              }`}
            >
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-extrabold leading-snug text-[#202124]">
                    {product.name}
                  </p>
                  <p className="mt-0.5 text-[10px] font-medium text-[#686868]">
                    {product.hindi}
                  </p>
                  <p className="mt-1 text-[9px] font-semibold text-[#686868]">
                    {product.qty}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="inline-flex rounded-md bg-[#800020] px-2 py-1 text-[10px] font-black text-[#F7C928]">
                    PRICE {money(product.price)}
                  </span>
                  <p className="mt-1 text-[10px] font-extrabold text-[#168447]">
                    {isHindi ? "कुल" : "TOTAL"}: {money(amount)}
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
                    onClick={() => updateQuantity(index, quantity - 1)}
                    disabled={quantity === 0}
                    aria-label={`Decrease ${product.name}`}
                    className="grid size-7 place-items-center rounded-lg border border-[#800020]/15 bg-[#FAF7EF] text-[#800020] disabled:opacity-30"
                  >
                    <Minus size={13} />
                  </button>

                  <span className="min-w-6 text-center text-xs font-black tabular-nums">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => updateQuantity(index, quantity + 1)}
                    aria-label={`Increase ${product.name}`}
                    className="grid size-7 place-items-center rounded-lg bg-[#168447] text-white"
                  >
                    <Plus size={13} />
                  </button>

                  <button
                    type="button"
                    onClick={() => updateQuantity(index, 0)}
                    disabled={quantity === 0}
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
          <span>{isHindi ? "किट का MRP" : "Kit MRP"}</span>
          <span className="font-bold line-through">{money(1155)}</span>
        </div>

        <div className="mt-2 flex items-center justify-between text-[12px]">
          <span className="font-bold text-[#202124]">
            {isHindi ? "किट ऑफर कीमत" : "Kit Offer Price"}
          </span>
          <span className="font-black text-[#168447]">{money(1100)}</span>
        </div>

        <div className="mt-1 flex items-center justify-between text-[11px] font-bold text-[#168447]">
          <span>{isHindi ? "आपकी बचत" : "You Save"}</span>
          <span>{money(55)}</span>
        </div>

        <div className="mt-3 border-t border-dashed border-black/10 pt-3">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-[#202124]">
                {isHindi ? "सामान का कुल मूल्य" : "Item-wise Total"}
              </p>
              <p className="mt-0.5 text-[10px] text-[#686868]">
                {selectedCount} / 13 {isHindi ? "सामान चुने गए" : "items selected"}
              </p>
            </div>
            <p className="text-2xl font-black tabular-nums text-[#800020]">
              {money(total)}
            </p>
          </div>
        </div>

        <p className="mt-3 text-[10px] leading-relaxed text-[#686868]">
          {isHindi
            ? "सामान का कुल मूल्य ऊपर दिए गए रेट के अनुसार है। अंतिम उपलब्धता और कस्टम कीमत Rashid Mega Mart द्वारा कन्फर्म की जाएगी।"
            : "Item-wise total uses the displayed prices. Final availability and customized price will be confirmed by Rashid Mega Mart."}
        </p>

        <button
          type="button"
          onClick={sendOrder}
          disabled={selectedCount === 0}
          className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#075b31] bg-gradient-to-b from-[#168447] to-[#106B38] px-4 py-3 text-xs font-extrabold text-white shadow-[0_4px_0_#084522] transition hover:-translate-y-0.5 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Image
            src="/Whatsapp-3d.svg"
            alt=""
            width={20}
            height={20}
            className="size-5"
          />
          {isHindi ? "WhatsApp पर भेजें" : "Send on WhatsApp"}
        </button>
      </footer>
    </section>
  );
}