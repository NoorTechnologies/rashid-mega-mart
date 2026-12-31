"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";

const KIT_PRICE = 3330;

const products = [
  { name: "Kinki (Broken Rice)", hindi: "किन्की (टूटा चावल)", qty: "25 KG BORI", price: 850 },
  { name: "Sarso Tel (Mustard Oil)", hindi: "सरसों तेल", qty: "3 L", price: 630 },
  { name: "Refined Oil", hindi: "रिफाइंड तेल", qty: "2 L", price: 352 },
  { name: "Atta (Flour)", hindi: "आटा", qty: "5 KG", price: 225 },
  { name: "Namak (Salt)", hindi: "नमक", qty: "2 PACKETS", price: 40 },
  { name: "Mirch (Chilli Powder)", hindi: "मिर्च पाउडर", qty: "200 GM", price: 80 },
  { name: "Haldi (Turmeric Powder)", hindi: "हल्दी पाउडर", qty: "200 GM", price: 70 },
  { name: "Dhaniya (Coriander Powder)", hindi: "धनिया पाउडर", qty: "200 GM", price: 60 },
  { name: "Dal (Lentils)", hindi: "दाल", qty: "2 KG", price: 190 },
  { name: "Jeera (Cumin)", hindi: "जीरा", qty: "100 GM", price: 50 },
  { name: "Manjan Colgate", hindi: "मंजन कोलगेट", qty: "1 PC", price: 30 },
  { name: "Surf Nirma", hindi: "सर्फ निरमा", qty: "12 PCS", price: 110 },
  { name: "Rin Sabun", hindi: "रिन साबुन", qty: "12 PCS", price: 110 },
  { name: "Bartan Wala Liquid", hindi: "बर्तन वाला लिक्विड", qty: "1 PC", price: 15 },
  { name: "Nahane Wala Sabun (Lux / Lifebuoy)", hindi: "नहाने वाला साबुन", qty: "3 PCS", price: 38 },
  { name: "Dettol Liquid", hindi: "डेटॉल लिक्विड", qty: "1 PC", price: 45 },
  { name: "Pasta", hindi: "पास्ता", qty: "1 KG", price: 55 },
  { name: "Besan", hindi: "बेसन", qty: "1 PACKET", price: 80 },
  { name: "Poha", hindi: "पोहा", qty: "1 PACKET", price: 55 },
  { name: "Kali Mirch (Black Pepper)", hindi: "काली मिर्च", qty: "50 GM", price: 50 },
  { name: "Shampoo", hindi: "शैम्पू", qty: "1 PATTA", price: 15 },
  { name: "Shakkar (Sugar)", hindi: "शक्कर", qty: "2 KG", price: 120 },
  { name: "Chai Patti (Tea Leaves)", hindi: "चाय पत्ती", qty: "250 GM", price: 60 },
];

const money = (value: number) =>
  `₹${value.toLocaleString("en-IN")}`;

export default function SpecialValueKitCustomizer() {
  const [quantities, setQuantities] = useState<number[]>(
    () => products.map(() => 1)
  );
  const [isHindi, setIsHindi] = useState(false);

  const total = useMemo(
    () =>
      products.reduce(
        (sum, product, index) =>
          sum + product.price * quantities[index],
        0
      ),
    [quantities]
  );

  const selectedCount = quantities.filter((count) => count > 0).length;

  const updateQuantity = (index: number, value: number) => {
    setQuantities((current) =>
      current.map((count, i) =>
        i === index ? Math.max(0, Math.min(99, value)) : count
      )
    );
  };

  const sendOrder = () => {
    const selectedItems = products
      .map((product, index) => ({
        ...product,
        count: quantities[index],
      }))
      .filter((product) => product.count > 0);

    if (selectedItems.length === 0) return;

    const itemLines = selectedItems.map(
      (product, index) =>
        `${index + 1}. ${product.name} (${product.qty}) x ${product.count} = ${money(product.price * product.count)}`
    );

    const message = [
      "SPECIAL VALUE GROCERY KIT",
      "",
      "Selected Items:",
      ...itemLines,
      "",
      `Item-wise Total: ${money(total)}`,
      `Final Kit Price: ${money(KIT_PRICE)}`,
      "",
      "Please confirm availability and order details.",
    ].join("\n");

    window.open(
      `https://wa.me/918962531603?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="overflow-hidden rounded-2xl border border-[#800020]/15 bg-[#FAF7EF] shadow-[0_12px_35px_rgba(32,33,36,0.07)]">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-[#F7C928] px-3 py-3.5 sm:px-4">
        <div>
          <p className="text-[9px] font-extrabold tracking-[0.16em] text-[#800020]">
            RASHID MEGA MART
          </p>
          <h2 className="mt-0.5 text-base font-black text-[#202124] sm:text-lg">
            {isHindi ? "स्पेशल वैल्यू किट" : "Customize Your Kit"}
          </h2>
          <p className="mt-0.5 text-[10px] font-semibold text-[#51431b]">
            {isHindi ? "अपनी जरूरत के अनुसार सामान चुनें" : "Adjust item quantities"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsHindi((value) => !value)}
          className="rounded-lg border border-[#800020]/20 bg-white px-3 py-2 text-[10px] font-extrabold text-[#800020] transition hover:bg-[#800020] hover:text-white"
        >
          {isHindi ? "English" : "हिंदी"}
        </button>
      </header>

      <div className="grid grid-cols-1 gap-2 bg-[#F7F3E9] p-2 sm:grid-cols-2 sm:p-3">
        {products.map((product, index) => {
          const count = quantities[index];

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

                <span className="shrink-0 rounded-md bg-[#168447]/10 px-2 py-1 text-[10px] font-black text-[#168447]">
                  {money(product.price)}
                </span>
              </div>

              <div className="mt-2.5 flex items-center justify-between border-t border-black/5 pt-2">
                <span className="text-[9px] font-semibold text-[#686868]">
                  {isHindi ? "कुल" : "Item Total"}:{" "}
                  <strong className="text-[#800020]">
                    {money(product.price * count)}
                  </strong>
                </span>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => updateQuantity(index, count - 1)}
                    disabled={count === 0}
                    aria-label={`Decrease ${product.name}`}
                    className="grid size-7 place-items-center rounded-lg border border-[#e9e2d6] text-[#800020] hover:bg-[#FAF7EF] disabled:opacity-30"
                  >
                    <Minus size={13} />
                  </button>

                  <span className="min-w-6 text-center text-xs font-black tabular-nums text-[#202124]">
                    {count}
                  </span>

                  <button
                    type="button"
                    onClick={() => updateQuantity(index, count + 1)}
                    aria-label={`Increase ${product.name}`}
                    className="grid size-7 place-items-center rounded-lg bg-[#800020] text-white hover:bg-[#600018]"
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
          <span className="font-bold">{money(KIT_PRICE)}</span>
        </div>

        <div className="mt-2 flex items-center justify-between text-[12px]">
          <span className="font-bold text-[#202124]">
            {isHindi ? "किट ऑफर कीमत" : "Kit Offer Price"}
          </span>
          <span className="font-black text-[#168447]">{money(KIT_PRICE)}</span>
        </div>

        <div className="mt-3 border-t border-dashed border-black/10 pt-3">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold text-[#202124]">
                {isHindi ? "सामान का कुल मूल्य" : "Item-wise Total"}
              </p>
              <p className="mt-0.5 text-[10px] text-[#686868]">
                {selectedCount} / 23 {isHindi ? "आइटम चुने गए" : "items selected"}
              </p>
            </div>
            <p className="text-2xl font-black tabular-nums text-[#800020]">
              {money(total)}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border-2 border-[#168447]/20 bg-white px-3 py-3 shadow-sm">
          <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#168447]">
            {isHindi ? "आपको देने हैं" : "YOU PAY"}
          </p>
          <div className="mt-1 flex items-end justify-between gap-2">
            <div>
              <p className="text-sm font-extrabold text-[#202124]">
                {isHindi ? "अंतिम किट कीमत" : "Final Kit Price"}
              </p>
              <p className="mt-0.5 text-[10px] text-[#686868]">
                {isHindi ? "किट की देय राशि" : "Fixed kit payable amount"}
              </p>
            </div>
            <p className="text-3xl font-black leading-none tabular-nums text-[#168447]">
              {money(KIT_PRICE)}
            </p>
          </div>
        </div>

        <p className="mt-3 text-[10px] leading-relaxed text-[#686868]">
          {isHindi
            ? "सामान का कुल मूल्य चुनी गई मात्रा के अनुसार बदलता है। किट की अंतिम देय राशि ₹3,330 है। उपलब्धता Rashid Mega Mart द्वारा कन्फर्म की जाएगी।"
            : "The item-wise total changes according to selected quantities. The fixed final payable kit price is ₹3,330. Availability will be confirmed by Rashid Mega Mart."}
        </p>

        <button
          type="button"
          onClick={sendOrder}
          disabled={selectedCount === 0}
          className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#075b31] bg-gradient-to-b from-[#168447] to-[#106B38] px-4 py-3 text-xs font-extrabold text-white shadow-[0_4px_0_#084522,0_7px_12px_rgba(16,107,56,0.16)] transition hover:-translate-y-0.5 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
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