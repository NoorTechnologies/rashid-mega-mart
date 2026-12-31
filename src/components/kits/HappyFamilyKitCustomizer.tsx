"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Minus, Plus, Trash2, Languages } from "lucide-react";

const products = [
  { name: "Kinki", hindi: "\u0915\u093f\u0928\u094d\u0915\u0940", qty: "5 kg / 5 किलो", price: 175 },
  { name: "Shakkar", hindi: "\u0936\u0915\u094d\u0915\u0930", qty: "2 kg / 2 किलो", price: 120 },
  { name: "Sarso Tel", hindi: "\u0938\u0930\u0938\u094b\u0902 \u0924\u0947\u0932", qty: "2 L / 2 लीटर", price: 420 },
  { name: "Refined Oil", hindi: "\u0930\u093f\u092b\u093e\u0907\u0902\u0921 \u0924\u0947\u0932", qty: "1 L / 1 लीटर", price: 176 },
  { name: "Arhar Dal", hindi: "\u0905\u0930\u0939\u0930 \u0926\u093e\u0932", qty: "2 kg / 2 किलो", price: 190 },
  { name: "Namak", hindi: "\u0928\u092e\u0915", qty: "1 Packet / 1 पैकेट", price: 15 },
  { name: "Mirch", hindi: "\u092e\u093f\u0930\u094d\u091a", qty: "100 g / 100 ग्राम", price: 45 },
  { name: "Haldi", hindi: "\u0939\u0932\u094d\u0926\u0940", qty: "100 g / 100 ग्राम", price: 40 },
  { name: "Dhaniya", hindi: "\u0927\u0928\u093f\u092f\u093e", qty: "100 g / 100 ग्राम", price: 30 },
  { name: "Nahane Wala Sabun", hindi: "\u0928\u0939\u093e\u0928\u0947 \u0935\u093e\u0932\u093e \u0938\u093e\u092c\u0941\u0928", qty: "3 pcs / 3 पीस", price: 30 },
  { name: "Bartan Wala Sabun", hindi: "\u092c\u0930\u094d\u0924\u0928 \u0935\u093e\u0932\u093e \u0938\u093e\u092c\u0941\u0928", qty: "3 pcs / 3 पीस", price: 15 },
  { name: "Shampoo", hindi: "\u0936\u0948\u092e\u094d\u092a\u0942", qty: "1 Patta / 1 पत्ता", price: 15 },
  { name: "Jeera", hindi: "\u091c\u0940\u0930\u093e", qty: "50 g / 50 ग्राम", price: 25 },
];

const money = (value: number) =>
  `\u20B9${value.toLocaleString("en-IN")}`;

export default function HappyFamilyKitCustomizer() {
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
      "I want to customize Happy Family Grocery Kit.",
      "",
      ...lines,
      "",
      `Customized item total: ${money(total)}`,
      `Kit MRP: ${money(1296)}`,
      `Kit Offer Price: ${money(1175)}`,
      `Original Kit Saving: ${money(121)}`,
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
              {isHindi ? "\u0905\u092a\u0928\u093e \u0915\u093f\u091f \u092c\u0928\u093e\u090f\u0901" : "BUILD YOUR OWN KIT"}
            </p>
            <h2 className="mt-0.5 text-[17px] font-black leading-tight">
              {isHindi ? "\u0939\u0948\u092a\u0940 \u092b\u0948\u092e\u093f\u0932\u0940 \u0915\u093f\u091f \u0915\u0938\u094d\u091f\u092e\u093e\u0907\u091c\u093c \u0915\u0930\u0947\u0902" : "Customize Happy Family Kit"}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setLanguage(isHindi ? "en" : "hi")}
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#800020]/20 bg-[#FAF7EF] px-3 text-[10px] font-extrabold text-[#800020]"
          >
            <Languages size={13} />
            {isHindi ? "English" : "\u0939\u093f\u0902\u0926\u0940"}
          </button>
        </div>

        <p className="mt-1.5 text-[10px] text-[#202124]/75">
          {isHindi
            ? "\u092e\u093e\u0924\u094d\u0930\u093e \u092c\u0926\u0932\u0947\u0902, \u0938\u093e\u092e\u093e\u0928 \u0939\u091f\u093e\u090f\u0901 \u0914\u0930 \u0928\u092f\u093e \u0915\u0941\u0932 \u092e\u0942\u0932\u094d\u092f \u0926\u0947\u0916\u0947\u0902\u0964"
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
                    {isHindi ? "\u0915\u0941\u0932" : "TOTAL"}: {money(amount)}
                  </p>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-[#800020]/10 pt-2">
                <span className="text-[9px] font-bold text-[#686868]">
                  {isHindi ? "\u092e\u093e\u0924\u094d\u0930\u093e" : "QUANTITY"}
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
          <span>{isHindi ? "\u0915\u093f\u091f \u0915\u093e MRP" : "Kit MRP"}</span>
          <span className="font-bold line-through">{money(1296)}</span>
        </div>

        <div className="mt-2 flex items-center justify-between text-[12px]">
          <span className="font-bold text-[#202124]">
            {isHindi ? "\u0915\u093f\u091f \u0911\u092b\u0930 \u0915\u0940\u092e\u0924" : "Kit Offer Price"}
          </span>
          <span className="font-black text-[#168447]">{money(1175)}</span>
        </div>

        <div className="mt-1 flex items-center justify-between text-[11px] font-bold text-[#168447]">
          <span>{isHindi ? "\u0906\u092a\u0915\u0940 \u092c\u091a\u0924" : "You Save"}</span>
          <span>{money(121)}</span>
        </div>

        <div className="mt-3 border-t border-dashed border-black/10 pt-3">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-[#202124]">
                {isHindi ? "\u0938\u093e\u092e\u093e\u0928 \u0915\u093e \u0915\u0941\u0932 \u092e\u0942\u0932\u094d\u092f" : "Item-wise Total"}
              </p>
              <p className="mt-0.5 text-[10px] text-[#686868]">
                {selectedCount} / 13 {isHindi ? "\u0938\u093e\u092e\u093e\u0928 \u091a\u0941\u0928\u0947 \u0917\u090f" : "items selected"}
              </p>
            </div>
            <p className="text-2xl font-black tabular-nums text-[#800020]">
              {money(total)}
            </p>
          </div>
        </div>

        <p className="mt-3 text-[10px] leading-relaxed text-[#686868]">
          {isHindi
            ? "\u0938\u093e\u092e\u093e\u0928 \u0915\u093e \u0915\u0941\u0932 \u092e\u0942\u0932\u094d\u092f \u090a\u092a\u0930 \u0926\u093f\u090f \u0917\u090f \u0930\u0947\u091f \u0915\u0947 \u0905\u0928\u0941\u0938\u093e\u0930 \u0939\u0948\u0964 \u0905\u0902\u0924\u093f\u092e \u0909\u092a\u0932\u092c\u094d\u0927\u0924\u093e \u0914\u0930 \u0915\u0938\u094d\u091f\u092e \u0915\u0940\u092e\u0924 Rashid Mega Mart \u0926\u094d\u0935\u093e\u0930\u093e \u0915\u0928\u094d\u092b\u0930\u094d\u092e \u0915\u0940 \u091c\u093e\u090f\u0917\u0940\u0964"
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
          {isHindi ? "WhatsApp \u092a\u0930 \u092d\u0947\u091c\u0947\u0902" : "Send on WhatsApp"}
        </button>
      </footer>
    </section>
  );
}