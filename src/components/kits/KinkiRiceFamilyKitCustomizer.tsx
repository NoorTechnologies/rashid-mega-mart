"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Languages, Minus, Plus, Trash2 } from "lucide-react";

const KIT_PRICE = 4119;
const KIT_MRP = 4294;
const KIT_SAVINGS = 175;

const products = [
  { name: "Kinki (Bori)", hindi: "किनकी (बोरी)", qty: "25 KG", price: 850 },
  { name: "Tel Phal (Mustard / Edible Oil)", hindi: "तेल फल (सरसों / खाने का तेल)", qty: "5 Litre", price: 900 },
  { name: "Refined Oil", hindi: "रिफाइंड तेल", qty: "2 Litre", price: 352 },
  { name: "Atta (Flour)", hindi: "आटा", qty: "5 KG", price: 235 },
  { name: "Desi Ghee", hindi: "देसी घी", qty: "200 GM", price: 164 },
  { name: "Dhaniya (Coriander Powder)", hindi: "धनिया पाउडर", qty: "200 GM", price: 60 },
  { name: "Mirch (Chilli Powder)", hindi: "मिर्च पाउडर", qty: "200 GM", price: 90 },
  { name: "Haldi (Turmeric Powder)", hindi: "हल्दी पाउडर", qty: "200 GM", price: 75 },
  { name: "Namak (Salt)", hindi: "नमक", qty: "2 Packets", price: 40 },
  { name: "Matar (Peas)", hindi: "मटर", qty: "1 KG", price: 65 },
  { name: "Shakkar (Sugar)", hindi: "शक्कर", qty: "5 KG", price: 300 },
  { name: "Chai Patti (Badshahi / Heeramoti)", hindi: "चाय पत्ती (बादशाही / हीरामोती)", qty: "1 Pack", price: 95 },
  { name: "Jeera (Cumin)", hindi: "जीरा", qty: "100 GM", price: 50 },
  { name: "Surf Nirma", hindi: "सर्फ निरमा", qty: "24 PCS", price: 210 },
  { name: "Rin Sabun", hindi: "रिन साबुन", qty: "24 PCS", price: 210 },
  { name: "Rin Ala (Chhota)", hindi: "रिन आला (छोटा)", qty: "1 PC", price: 45 },
  { name: "Colgate", hindi: "कोलगेट", qty: "1 PC", price: 73 },
  { name: "Pasta", hindi: "पास्ता", qty: "1 KG", price: 55 },
  { name: "Nahane Wala Sabun Set", hindi: "नहाने वाला साबुन सेट", qty: "1 SET", price: 70 },
  { name: "Poha", hindi: "पोहा", qty: "1 Packet", price: 55 },
  { name: "Moongphali (Peanuts)", hindi: "मूंगफली", qty: "1 Pav (~250 GM)", price: 40 },
  { name: "Magic (Detergent / Refill)", hindi: "मैजिक (डिटर्जेंट / रिफिल)", qty: "1 PC", price: 20 },
  { name: "Black Agarbatti (Dibba)", hindi: "ब्लैक अगरबत्ती (डिब्बा)", qty: "1 Box", price: 90 },
  { name: "Biscuit", hindi: "बिस्कुट", qty: "1 PC", price: 20 },
  { name: "Namkeen", hindi: "नमकीन", qty: "1 PC", price: 70 },
  { name: "Harpic (Chhota)", hindi: "हार्पिक (छोटा)", qty: "1 PC", price: 45 },
  { name: "Shampoo", hindi: "शैम्पू", qty: "1 Patta / Strip", price: 15 },
];

const money = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export default function KinkiRiceFamilyKitCustomizer() {
  const [quantities, setQuantities] = useState<number[]>(() => products.map(() => 1));
  const [isHindi, setIsHindi] = useState(false);

  const total = useMemo(
    () => products.reduce((sum, product, index) => sum + product.price * quantities[index], 0),
    [quantities]
  );

  const selectedCount = quantities.filter((count) => count > 0).length;

  const updateQuantity = (index: number, value: number) => {
    setQuantities((current) =>
      current.map((count, i) => i === index ? Math.max(0, Math.min(99, value)) : count)
    );
  };

  const sendOrder = () => {
    const selectedItems = products
      .map((product, index) => ({ ...product, count: quantities[index] }))
      .filter((product) => product.count > 0);

    if (!selectedItems.length) return;

    const itemLines = selectedItems.map(
      (product, index) =>
        `${index + 1}. ${product.name} (${product.qty}) x ${product.count} = ${money(product.price * product.count)}`
    );

    const message = [
      "NAMASTE RASHID MEGA MART!",
      "I want to order the Kinki Rice Family Kit.",
      "",
      "Selected Items:",
      ...itemLines,
      "",
      `Selected Item-wise Total: ${money(total)}`,
      `Handwritten Slip MRP: ${money(KIT_MRP)}`,
      `Final Kit Offer Price (Payable): ${money(KIT_PRICE)}`,
      `You Save: ${money(KIT_SAVINGS)}`,
      "",
      "Note: The supplied item rates total ₹4,316, which is ₹22 above the handwritten slip MRP. Please confirm the details and availability.",
    ].join("\n");

    window.open(
      `https://wa.me/918962531603?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="my-4 overflow-hidden rounded-2xl border border-[#800020]/15 bg-[#FAF7EF] shadow-[0_12px_35px_rgba(32,33,36,0.07)]">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-[#F7C928] px-3 py-3.5 sm:px-4">
        <div>
          <p className="text-[9px] font-extrabold tracking-[0.16em] text-[#800020]">
            RASHID MEGA MART · 27 ITEMS
          </p>
          <h2 className="mt-0.5 text-base font-black text-[#202124] sm:text-lg">
            {isHindi ? "किनकी राइस फैमिली किट कस्टमाइज़ करें" : "Customize Your Kinki Rice Family Kit"}
          </h2>
          <p className="mt-1 text-[10px] font-semibold text-[#51431b]">
            {isHindi ? "सामान की मात्रा बदलें या सामान हटाएं" : "Adjust quantities or remove items"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsHindi((value) => !value)}
          aria-label="Change language"
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-[#800020]/20 bg-white px-3 text-[10px] font-extrabold text-[#800020] transition hover:-translate-y-0.5"
        >
          <Languages size={13} />
          {isHindi ? "English" : "हिंदी"}
        </button>
      </header>

      <div className="grid grid-cols-1 gap-2 bg-[#F7F3E9] p-2 sm:grid-cols-2 sm:p-3">
        {products.map((product, index) => {
          const count = quantities[index];
          const amount = product.price * count;

          return (
            <article
              key={product.name}
              className={`rounded-xl border bg-white p-2.5 transition ${
                count === 0
                  ? "border-black/5 opacity-55"
                  : "border-[#e9e2d6] hover:border-[#800020]/25"
              }`}
            >
              <div className="flex items-start gap-2">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#F7C928]/35 text-[10px] font-black text-[#800020]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[11px] font-extrabold leading-snug text-[#202124]">
                    {isHindi ? product.hindi : product.name}
                  </h3>
                  <p className="mt-1 text-[9px] font-bold text-[#686868]">
                    {product.qty}
                  </p>
                </div>

                <span className="shrink-0 rounded-md bg-[#800020] px-2 py-1 text-[10px] font-black text-[#F7C928]">
                  {money(product.price)}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-black/5 pt-2">
                <span className="text-[9px] font-semibold text-[#686868]">
                  {isHindi ? "कुल" : "Item Total"}:{" "}
                  <strong className="text-[#168447]">{money(amount)}</strong>
                </span>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(index, count - 1)}
                    disabled={count === 0}
                    aria-label={`Decrease ${product.name}`}
                    className="grid size-7 place-items-center rounded-lg border border-[#e9e2d6] text-[#800020] disabled:opacity-30"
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
          <span className="font-bold line-through">{money(KIT_MRP)}</span>
        </div>

        <div className="mt-2 flex items-center justify-between text-[12px]">
          <span className="font-bold text-[#202124]">
            {isHindi ? "किट ऑफर कीमत" : "Kit Offer Price"}
          </span>
          <span className="font-black text-[#168447]">{money(KIT_PRICE)}</span>
        </div>

        <div className="mt-1 flex items-center justify-between text-[11px] font-bold text-[#168447]">
          <span>{isHindi ? "आपकी बचत" : "You Save"}</span>
          <span>{money(KIT_SAVINGS)}</span>
        </div>

        <div className="mt-3 border-t border-dashed border-black/10 pt-3">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-[#202124]">
                {isHindi ? "सामान का कुल मूल्य" : "Item-wise Total"}
              </p>
              <p className="mt-0.5 text-[10px] text-[#686868]">
                {selectedCount} / 27 {isHindi ? "आइटम चुने गए" : "items selected"}
              </p>
            </div>
            <p className="text-2xl font-black tabular-nums text-[#800020]">
              {money(total)}
            </p>
          </div>
        </div>
        <div className="mt-3 rounded-xl border-2 border-[#168447]/20 bg-white px-3 py-3 shadow-sm">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#168447]">
            {isHindi ? "आपको देने हैं" : "YOU PAY"}
          </p>
          <div className="mt-1 flex items-end justify-between gap-2">
            <div>
              <p className="text-sm font-extrabold text-[#202124]">
                {isHindi ? "अंतिम किट कीमत" : "Final Kit Price"}
              </p>
              <p className="mt-0.5 text-[10px] text-[#686868]">
                {isHindi ? "छूट के बाद देय राशि" : "Fixed amount payable"}
              </p>
            </div>
            <p className="text-3xl font-black leading-none tabular-nums text-[#168447]">
              {money(KIT_PRICE)}
            </p>
          </div>
        </div>

        <p className="mt-3 text-[10px] leading-relaxed text-[#686868]">
          {isHindi
            ? "चुनी गई मात्रा के अनुसार सामान का कुल मूल्य बदलेगा। किट की अंतिम देय राशि ₹4,119 है। उपलब्धता Rashid Mega Mart द्वारा कन्फर्म की जाएगी।"
            : "The item-wise total changes according to selected quantities. The fixed final payable kit price is ₹4,119. Availability will be confirmed by Rashid Mega Mart."}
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