"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Minus, Plus, Trash2, Languages } from "lucide-react";

const products = [
  { name: "Bullet Chawal (26 kg Bori)", hindi: "\u092c\u0941\u0932\u0947\u091f \u091a\u093e\u0935\u0932 (\u092c\u094b\u0930\u0940)", quantity: "26 kg", price: 1665 },
  { name: "Tel Phal", hindi: "\u0924\u0947\u0932 \u092b\u0932", quantity: "5 L", price: 900 },
  { name: "Refined Oil", hindi: "\u0930\u093f\u092b\u093e\u0907\u0902\u0921 \u0924\u0947\u0932", quantity: "2 L", price: 352 },
  { name: "Atta", hindi: "\u0906\u091f\u093e", quantity: "5 kg", price: 235 },
  { name: "Desi Ghee", hindi: "\u0926\u0947\u0938\u0940 \u0918\u0940", quantity: "500 g", price: 390 },
  { name: "Dhaniya", hindi: "\u0927\u0928\u093f\u092f\u093e", quantity: "200 g", price: 60 },
  { name: "Haldi", hindi: "\u0939\u0932\u094d\u0926\u0940", quantity: "200 g", price: 70 },
  { name: "Mirch", hindi: "\u092e\u093f\u0930\u094d\u091a", quantity: "200 g", price: 85 },
  { name: "Namak", hindi: "\u0928\u092e\u0915", quantity: "2 Packets", price: 65 },
  { name: "Matar Sukhi", hindi: "\u0938\u0942\u0916\u0940 \u092e\u091f\u0930", quantity: "1 kg", price: 65 },
  { name: "Shakkar", hindi: "\u0936\u0915\u094d\u0915\u0930", quantity: "5 kg", price: 300 },
  { name: "Chai Patti", hindi: "\u091a\u093e\u092f \u092a\u0924\u094d\u0924\u0940", quantity: "500 g", price: 120 },
  { name: "Jeera", hindi: "\u091c\u0940\u0930\u093e", quantity: "200 g", price: 50 },
  { name: "Rin Sabun", hindi: "\u0930\u093f\u0928 \u0938\u093e\u092c\u0941\u0928", quantity: "24 pcs", price: 220 },
  { name: "Nirma Surf", hindi: "\u0928\u093f\u0930\u094d\u092e\u093e \u0938\u0930\u094d\u092b", quantity: "24 Packets", price: 220 },
  { name: "Rin Ala (Bada)", hindi: "\u0930\u093f\u0928 \u0906\u0932\u093e (\u092c\u0921\u093c\u093e)", quantity: "1 pc", price: 95 },
  { name: "Dettol Liquid", hindi: "\u0921\u0947\u091f\u0949\u0932 \u0932\u093f\u0915\u094d\u0935\u093f\u0921", quantity: "1 pc", price: 45 },
  { name: "Colgate", hindi: "\u0915\u0949\u0932\u0917\u0947\u091f", quantity: "1 pc", price: 70 },
  { name: "Nahane Wala Sabun (Bada Set)", hindi: "\u0928\u0939\u093e\u0928\u0947 \u0935\u093e\u0932\u093e \u0938\u093e\u092c\u0941\u0928 (\u092c\u0921\u093c\u093e \u0938\u0947\u091f)", quantity: "2 Sets", price: 150 },
  { name: "Magic", hindi: "\u092e\u0948\u091c\u093f\u0915", quantity: "1 pc", price: 20 },
  { name: "Pasta", hindi: "\u092a\u093e\u0938\u094d\u0924\u093e", quantity: "1 kg", price: 55 },
  { name: "Badi", hindi: "\u092c\u0921\u093c\u0940", quantity: "3 Packets", price: 30 },
  { name: "All Out (Dibba)", hindi: "\u0911\u0932 \u0906\u0909\u091f (\u0921\u093f\u092c\u094d\u092c\u093e)", quantity: "1 Box", price: 90 },
  { name: "Ghadi Gel", hindi: "\u0918\u0921\u093c\u0940 \u091c\u0947\u0932", quantity: "2 pcs", price: 20 },
  { name: "Brush (Achha Wala)", hindi: "\u092c\u094d\u0930\u0936 (\u0905\u091a\u094d\u091b\u093e \u0935\u093e\u0932\u093e)", quantity: "1 pc", price: 30 },
  { name: "Poha", hindi: "\u092a\u094b\u0939\u093e", quantity: "1 Packet", price: 55 },
  { name: "Moongphali", hindi: "\u092e\u0942\u0902\u0917\u092b\u0932\u0940", quantity: "1 Pav", price: 40 },
];

const money = (value: number) =>
  `\u20B9${value.toLocaleString("en-IN")}`;

export default function BulletRiceFamilyKitCustomizer() {
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [quantities, setQuantities] = useState<number[]>(
    products.map(() => 1)
  );

  const total = useMemo(
    () =>
      products.reduce(
        (sum, product, index) =>
          sum + product.price * quantities[index],
        0
      ),
    [quantities]
  );

  const selectedCount = quantities.filter((value) => value > 0).length;
  const isHindi = language === "hi";

  function updateQuantity(index: number, next: number) {
    setQuantities((current) =>
      current.map((value, i) =>
        i === index ? Math.max(0, next) : value
      )
    );
  }

  function sendOrder() {
    if (!selectedCount) return;

    const lines = products.flatMap((product, index) => {
      const count = quantities[index];
      if (!count) return [];

      return [
        `${product.name} / ${product.hindi}`,
        `Quantity: ${product.quantity} x ${count}`,
        `PRICE: ${money(product.price)} | Amount: ${money(product.price * count)}`,
      ];
    });

    const message = [
      "Namaste Rashid Mega Mart!",
      "I want to customize the Bullet Rice Family Kit.",
      "",
      ...lines,
      "",
      `Customized item total: ${money(total)}`,
      `Kit MRP: ${money(5497)}`,
      `Regular Kit Offer Price: ${money(5320)}`,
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
            <h2 className="mt-0.5 text-[17px] font-black leading-tight tracking-tight">
              {isHindi ? "अपना किट कस्टमाइज़ करें" : "Customize Your Kit"}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setLanguage(isHindi ? "en" : "hi")}
            aria-label="Change customizer language"
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#800020]/20 bg-[#FAF7EF] px-3 text-[10px] font-extrabold text-[#800020] shadow-[0_2px_0_rgba(128,0,32,0.18)] transition hover:-translate-y-0.5 active:translate-y-0"
          >
            <Languages size={13} />
            {isHindi ? "English" : "हिंदी"}
          </button>
        </div>

        <p className="mt-1.5 text-[10px] leading-relaxed text-[#202124]/75">
          {isHindi
            ? "सामान की मात्रा बदलें, सामान हटाएं और नया कुल मूल्य देखें।"
            : "Change quantities, remove items and see your updated total."}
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
                  <p className="mt-0.5 text-[10px] font-medium text-[#686868]">
                    {product.hindi}
                  </p>
                  <p className="mt-1 text-[9px] font-semibold text-[#686868]">
                    {product.quantity}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="inline-flex rounded-md bg-[#800020] px-2 py-1 text-[10px] font-black text-[#F7C928] shadow-[0_2px_0_#4d0013]">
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
          <span>
            {isHindi ? "अधिकतम खुदरा मूल्य (MRP)" : "Maximum Retail Price (MRP)"}
          </span>
          <span className="font-bold line-through">{money(5497)}</span>
        </div>

        <div className="mt-2 flex items-center justify-between text-[12px]">
          <span className="font-bold text-[#202124]">
            {isHindi ? "किट ऑफर कीमत" : "Kit Offer Price"}
          </span>
          <span className="font-black text-[#168447]">{money(5320)}</span>
        </div>

        <div className="mt-1 flex items-center justify-between text-[11px] font-bold text-[#168447]">
          <span>{isHindi ? "आपकी बचत" : "You Save"}</span>
          <span>{money(177)}</span>
        </div>

        <div className="mt-3 border-t border-dashed border-black/10 pt-3">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-[#202124]">
                {isHindi ? "सामान का कुल मूल्य" : "Item-wise Total"}
              </p>
              <p className="mt-0.5 text-[10px] text-[#686868]">
                {selectedCount} / 14 {isHindi ? "सामान चुने गए" : "items selected"}
              </p>
            </div>
            <p className="text-2xl font-black tabular-nums text-[#800020]">
              {money(total)}
            </p>
          </div>
        </div>

        <p className="mt-3 text-[10px] leading-relaxed text-[#686868]">
          {isHindi
            ? "सामान का कुल मूल्य ऊपर दिए गए PRICE के अनुसार है। अंतिम उपलब्धता और कस्टम कीमत Rashid Mega Mart द्वारा कन्फर्म की जाएगी।"
            : "Item-wise total is calculated using the displayed prices. Final availability and customized price will be confirmed by Rashid Mega Mart."}
        </p>

        <button
          type="button"
          onClick={sendOrder}
          disabled={selectedCount === 0}
          className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#075b31] bg-gradient-to-b from-[#168447] to-[#106B38] px-4 py-3 text-xs font-extrabold text-white shadow-[0_4px_0_#084522,0_7px_12px_rgba(16,107,56,0.16)] transition hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_#084522] disabled:cursor-not-allowed disabled:opacity-40"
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