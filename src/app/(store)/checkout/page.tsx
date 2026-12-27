"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getFirstOrderOfferStatus } from "@/lib/offers";
import { groceryKits } from "@/data/kits";

const WHATSAPP_NUMBER = "918962531603";

const formatPrice = (price: number) =>
  `₹${price.toLocaleString("en-IN")}`;

export default function CheckoutPage() {
  const { items, hydrated, subtotal } = useCart();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const cleanPhone = phone.replace(/\D/g, "");

    if (cleanPhone.length !== 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (items.length === 0) {
      setError("Your cart is empty. Please add a grocery kit first.");
      return;
    }

    const orderLines = items
      .map((cartItem) => {
        const kit = groceryKits.find(
          (entry) => entry.id === cartItem.kitId
        );

        if (!kit) return null;

        return `• ${kit.name} × ${cartItem.quantity} = ${formatPrice(
          kit.price * cartItem.quantity
        )}`;
      })
      .filter(Boolean)
      .join("\n");

    const message = [
      "🛒 *NEW ORDER REQUEST — RASHID MEGA MART*",
      "",
      "*Customer Details*",
      `Name: ${name.trim()}`,
      `Mobile: ${cleanPhone}`,
      `Address: ${address.trim()}`,
      landmark.trim() ? `Landmark: ${landmark.trim()}` : "",
      "",
      "*Order Details*",
      orderLines,
      "",
      `*Subtotal: ${formatPrice(subtotal)}*`,
      `Payment Preference: ${payment}`,
      "",
      "Please confirm item availability, delivery charges and final order details.",
      "I understand that my order will be confirmed only after owner approval.",
    ]
      .filter(Boolean)
      .join("\n");

    const offerStatus = getFirstOrderOfferStatus(subtotal);
const offerLine = offerStatus.eligible
  ? "\nFirst-order offer: ₹50 off, please verify"
  : "";
const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${message}${offerLine}`)}`;

    window.location.href = whatsappUrl;
  }

  if (!hydrated) {
    return (
      <main className="min-h-[60vh] bg-[#FAF7EF] px-4 py-16">
        <div className="mx-auto max-w-3xl animate-pulse">
          <div className="h-8 w-48 rounded bg-[#E9E2D5]" />
          <div className="mt-6 h-72 rounded-2xl bg-white" />
        </div>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#FAF7EF] px-4 py-14">
        <div className="text-center">
          <h1 className="text-2xl font-extrabold text-[#202124]">
            Your cart is empty
          </h1>
          <p className="mt-2 text-sm text-[#686868]">
            Add a grocery kit before proceeding to checkout.
          </p>
          <Link
            href="/kits"
            className="mt-6 inline-flex rounded-xl bg-[#168447] px-6 py-3 text-sm font-bold text-white"
          >
            Explore Grocery Kits
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF7EF] px-4 py-5 pb-12 sm:py-8">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#686868] hover:text-[#168447]"
        >
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#168447]">
            Rashid Mega Mart
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#202124]">
            Checkout
          </h1>
          <p className="mt-2 text-sm text-[#686868]">
            Enter your delivery details to send your order request.
          </p>
        </div>

        <div className="mt-5 grid items-start gap-4 sm:gap-6 lg:grid-cols-[1fr_340px]">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-[#E9E2D5] bg-white p-4 sm:space-y-5 sm:p-7"
          >
            <section>
              <h2 className="text-lg font-extrabold text-[#202124]">
                Delivery Information
              </h2>

              <div className="mt-5 space-y-4">
                <div>
                  <label htmlFor="customer-name" className="mb-2 block text-sm font-bold text-[#202124]">
                    Full Name *
                  </label>
                  <input
                    id="customer-name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    maxLength={80}
                    autoComplete="name"
                    placeholder="Enter your full name"
                    className="min-h-12 w-full rounded-xl border border-[#E9E2D5] bg-[#FAF7EF] px-4 text-sm text-[#202124] outline-none transition focus:border-[#168447] focus:ring-2 focus:ring-[#168447]/10"
                  />
                </div>

                <div>
                  <label htmlFor="customer-phone" className="mb-2 block text-sm font-bold text-[#202124]">
                    Mobile Number *
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(event) =>
                      setPhone(event.target.value.replace(/\D/g, "").slice(0, 10))
                    }
                    required
                    maxLength={10}
                    autoComplete="tel"
                    placeholder="10-digit mobile number"
                    className="min-h-12 w-full rounded-xl border border-[#E9E2D5] bg-[#FAF7EF] px-4 text-sm text-[#202124] outline-none transition focus:border-[#168447] focus:ring-2 focus:ring-[#168447]/10"
                  />
                </div>

                <div>
                  <label htmlFor="customer-address" className="mb-2 block text-sm font-bold text-[#202124]">
                    Full Delivery Address *
                  </label>
                  <textarea
                    id="customer-address"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    required
                    maxLength={400}
                    rows={3}
                    autoComplete="street-address"
                    placeholder="House number, street, area, city and PIN code"
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FAF7EF] px-4 py-3 text-sm text-[#202124] outline-none transition focus:border-[#168447] focus:ring-2 focus:ring-[#168447]/10"
                  />
                </div>

                <div>
                  <label htmlFor="customer-landmark" className="mb-2 block text-sm font-bold text-[#202124]">
                    Nearby Landmark (Optional)
                  </label>
                  <input
                    id="customer-landmark"
                    value={landmark}
                    onChange={(event) => setLandmark(event.target.value)}
                    maxLength={120}
                    placeholder="Nearby school, shop or landmark"
                    className="min-h-12 w-full rounded-xl border border-[#E9E2D5] bg-[#FAF7EF] px-4 text-sm text-[#202124] outline-none transition focus:border-[#168447] focus:ring-2 focus:ring-[#168447]/10"
                  />
                </div>
              </div>
            </section>

            <div className="border-t border-[#E9E2D5]" />

            <section>
              <h2 className="text-lg font-extrabold text-[#202124]">
                Payment Preference
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {["Cash on Delivery", "UPI on Delivery"].map((option) => (
                  <label
                    key={option}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-bold transition ${
                      payment === option
                        ? "border-[#168447] bg-[#F0F7F0] text-[#106B38]"
                        : "border-[#E9E2D5] text-[#202124]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={option}
                      checked={payment === option}
                      onChange={() => setPayment(option)}
                      className="accent-[#168447]"
                    />
                    {option}
                  </label>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#686868]">
                Payment will be collected on delivery. No online payment is required now.
              </p>
            </section>

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#168447] px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#106B38] active:scale-[0.99]"
            >
              <Image src="/Whatsapp-3d.svg" alt="WhatsApp" width={22} height={22} />
              Send Order on WhatsApp
            </button>

            <p className="text-center text-xs leading-5 text-[#686868]">
              Your WhatsApp app will open with your order details. You must send the message to submit your request.
            </p>
          </form>

          <aside className="rounded-2xl border border-[#E9E2D5] bg-white p-5 lg:sticky lg:top-24">
            <h2 className="text-lg font-extrabold text-[#202124]">
              Order Summary
            </h2>

            <div className="mt-5 space-y-4">
              {items.map((cartItem) => {
                const kit = groceryKits.find(
                  (entry) => entry.id === cartItem.kitId
                );

                if (!kit) return null;

                return (
                  <div key={cartItem.kitId} className="flex justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-[#202124]">
                        {kit.name}
                      </p>
                      <p className="mt-1 text-xs text-[#686868]">
                        Qty: {cartItem.quantity}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-[#202124]">
                      {formatPrice(kit.price * cartItem.quantity)}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex justify-between border-t border-[#E9E2D5] pt-4">
              <span className="font-bold text-[#202124]">Subtotal</span>
              <span className="text-xl font-extrabold text-[#800020]">
                {formatPrice(subtotal)}
              </span>
            </div>

            <p className="mt-3 text-xs leading-5 text-[#686868]">
              Delivery charges and final availability will be confirmed by the store.
            </p>

            <div className="mt-5 flex gap-3 rounded-xl bg-[#F0F7F0] p-3">
              <ShieldCheck size={20} className="shrink-0 text-[#168447]" />
              <p className="text-xs leading-5 text-[#106B38]">
                Your order is subject to confirmation by Rashid Mega Mart.
              </p>
            </div>

            <div className="mt-3 flex gap-3 rounded-xl bg-[#FAF7EF] p-3">
              <MapPin size={20} className="shrink-0 text-[#800020]" />
              <p className="text-xs leading-5 text-[#686868]">
                Serving Rewa and nearby areas.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}


