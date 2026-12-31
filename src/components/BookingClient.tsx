"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check, Copy, MapPin, Package, Truck } from "lucide-react";
import { groceryKits } from "@/data/kits";

type BookingMode = "pickup" | "delivery";
type PaymentMode = "COD" | "UPI on delivery";

type BookingDraft = {
  ref: string;
  name: string;
  phone: string;
  area: string;
  mode: BookingMode;
  kitId: string;
  payment: PaymentMode;
  notes: string;
};

const STORAGE_KEY = "rashid-mega-mart-booking-draft";

const createRef = () =>
  `RMM-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

const initialDraft = (kitId = ""): BookingDraft => ({
  ref: "",
  name: "",
  phone: "",
  area: "",
  mode: "pickup",
  kitId,
  payment: "COD",
  notes: "",
});

export default function BookingClient({
  initialKitId = "",
  compact = false,
}: {
  initialKitId?: string;
  compact?: boolean;
}) {
  const [draft, setDraft] = useState<BookingDraft>(() => initialDraft(initialKitId));
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let restored = {
      ...initialDraft(initialKitId),
      ref: createRef(),
    };

    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved) as Partial<BookingDraft>;
        restored = {
          ...restored,
          ...parsed,
          ref: parsed.ref || restored.ref,
          kitId: initialKitId || parsed.kitId || "",
        };
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore booking after hydration.
    setDraft(restored);
    setReady(true);
  }, [initialKitId]);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
  }, [draft, ready]);

  const selectedKit = useMemo(
    () => groceryKits.find((kit) => kit.id === draft.kitId),
    [draft.kitId]
  );

  const money = (value: number) =>
    `\u20B9${value.toLocaleString("en-IN")}`;

  const summary = [
    "RASHID MEGA MART — BOOKING REQUEST",
    `Reference: ${draft.ref}`,
    `Name: ${draft.name || "Not entered"}`,
    `Phone: ${draft.phone || "Not entered"}`,
    `Booking: ${draft.mode === "pickup" ? "Local Pick-up" : "Free Doorstep Delivery (up to 5 KM)"}`,
    `Location / Landmark: ${draft.area || "Not entered"}`,
    `Kit: ${selectedKit ? selectedKit.name : draft.kitId === "custom" ? "Custom Kit" : "Not selected"}`,
    `Kit price: ${selectedKit ? money(selectedKit.price) : draft.kitId === "custom" ? "To be confirmed" : "To be confirmed"}`,
    `Payment: ${draft.payment}`,
    `Notes: ${draft.notes || "None"}`,
    "",
    "Please confirm availability and final order details.",
  ].join("\n");

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function sendWhatsApp() {
    if (!draft.name.trim() || !/^[6-9]\d{9}$/.test(draft.phone) || !draft.area.trim() || !draft.kitId) {
      return;
    }

    window.location.href =
      `https://wa.me/918962531603?text=${encodeURIComponent(summary)}`;
  }

  const inputClass =
    "mt-1.5 min-h-11 w-full rounded-xl border border-[#800020]/15 bg-white px-3 text-[12px] font-semibold text-[#202124] outline-none transition placeholder:font-normal placeholder:text-[#999] focus:border-[#800020] focus:ring-2 focus:ring-[#800020]/10";

  if (compact) {
    return (
      <section className="my-4 overflow-hidden rounded-2xl border border-[#800020]/15 bg-white shadow-[0_7px_22px_rgba(32,33,36,0.05)]">
        <div className="flex items-center gap-3 bg-[#F7C928] px-3 py-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#800020] text-[#F7C928]">
            <CalendarCheck size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.13em] text-[#800020]">
              Pick-up & Delivery
            </p>
            <h2 className="text-[15px] font-black leading-tight">
              Book this grocery kit
            </h2>
          </div>
          <ArrowRight size={17} className="shrink-0 text-[#800020]" />
        </div>

        <div className="p-3">
          <p className="text-[11px] leading-relaxed text-[#686868]">
            Reserve your kit for local pick-up at Ghoghar or request free doorstep delivery up to 5 KM.
          </p>
          <Link
            href={`/book?kit=${encodeURIComponent(initialKitId)}`}
            className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#4a0012] bg-gradient-to-b from-[#a30b31] to-[#800020] px-4 text-[11px] font-extrabold text-white shadow-[0_4px_0_#3f000f] transition hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <CalendarCheck size={15} />
            Book Pick-up / Delivery
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
      <section className="overflow-hidden rounded-2xl border border-[#800020]/15 bg-white shadow-[0_8px_28px_rgba(32,33,36,0.05)]">
        <header className="bg-[#F7C928] px-4 py-4 sm:px-5">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-[#800020]">
            Rashid Mega Mart · Ghoghar, Rewa
          </p>
          <h2 className="mt-1 text-2xl font-black tracking-tight text-[#202124]">
            Book your order<span className="text-[#800020]">.</span>
          </h2>
          <p className="mt-1 text-[11px] leading-relaxed text-[#202124]/70">
            Choose pick-up or doorstep delivery. Your order will be confirmed by our team on WhatsApp.
          </p>
        </header>

        <div className="space-y-4 p-4 sm:p-5">
          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#686868]">
              Choose booking method
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDraft((d) => ({ ...d, mode: "pickup" }))}
                className={`rounded-xl border p-3 text-left transition ${
                  draft.mode === "pickup"
                    ? "border-[#800020] bg-[#800020]/[0.05] ring-1 ring-[#800020]"
                    : "border-[#e8e0d5] bg-[#FAF7EF]"
                }`}
              >
                <MapPin size={19} className="mb-2 text-[#800020]" />
                <span className="block text-[11px] font-extrabold">Local Pick-up</span>
                <span className="mt-1 block text-[9px] leading-relaxed text-[#686868]">
                  Collect from Ghoghar, Rewa
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDraft((d) => ({ ...d, mode: "delivery" }))}
                className={`rounded-xl border p-3 text-left transition ${
                  draft.mode === "delivery"
                    ? "border-[#168447] bg-[#168447]/[0.05] ring-1 ring-[#168447]"
                    : "border-[#e8e0d5] bg-[#FAF7EF]"
                }`}
              >
                <Truck size={19} className="mb-2 text-[#168447]" />
                <span className="block text-[11px] font-extrabold">Doorstep Delivery</span>
                <span className="mt-1 block text-[9px] leading-relaxed text-[#686868]">
                  Free delivery up to 5 KM
                </span>
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="booking-kit" className="text-[10px] font-extrabold uppercase tracking-wider text-[#686868]">
              Select your kit
            </label>
            <select
              id="booking-kit"
              value={draft.kitId}
              onChange={(event) => setDraft((d) => ({ ...d, kitId: event.target.value }))}
              className={inputClass}
            >
              <option value="">Choose a grocery kit</option>
              {groceryKits.map((kit) => (
                <option key={kit.id} value={kit.id}>
                  {kit.name} — {money(kit.price)}
                </option>
              ))}
              <option value="custom">Custom Kit — discuss items</option>
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-name" className="text-[10px] font-extrabold uppercase tracking-wider text-[#686868]">
                Your name
              </label>
              <input
                id="booking-name"
                autoComplete="name"
                value={draft.name}
                onChange={(event) => setDraft((d) => ({ ...d, name: event.target.value }))}
                placeholder="Enter full name"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="booking-phone" className="text-[10px] font-extrabold uppercase tracking-wider text-[#686868]">
                Phone / WhatsApp
              </label>
              <input
                id="booking-phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                autoComplete="tel-national"
                value={draft.phone}
                onChange={(event) => setDraft((d) => ({ ...d, phone: event.target.value.replace(/\D/g, "").slice(0, 10) }))}
                placeholder="10-digit mobile number"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="booking-area" className="text-[10px] font-extrabold uppercase tracking-wider text-[#686868]">
              Area / Landmark
            </label>
            <input
              id="booking-area"
              value={draft.area}
              onChange={(event) => setDraft((d) => ({ ...d, area: event.target.value }))}
              placeholder={draft.mode === "pickup" ? "Your area (optional landmark)" : "Delivery address / nearby landmark"}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-[10px] font-extrabold uppercase tracking-wider text-[#686868]">
              Payment on handover
            </label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(["COD", "UPI on delivery"] as PaymentMode[]).map((payment) => (
                <button
                  key={payment}
                  type="button"
                  onClick={() => setDraft((d) => ({ ...d, payment }))}
                  className={`min-h-10 rounded-xl border px-2 text-[10px] font-extrabold transition ${
                    draft.payment === payment
                      ? "border-[#800020] bg-[#800020] text-white"
                      : "border-[#e8e0d5] bg-[#FAF7EF] text-[#202124]"
                  }`}
                >
                  {payment}
                </button>
              ))}
            </div>
          </div>

          {draft.kitId === "custom" && (
            <div>
              <label htmlFor="booking-notes" className="text-[10px] font-extrabold uppercase tracking-wider text-[#686868]">
                Custom kit items / notes
              </label>
              <textarea
                id="booking-notes"
                value={draft.notes}
                onChange={(event) => setDraft((d) => ({ ...d, notes: event.target.value }))}
                placeholder="Mention the grocery items and quantities you need..."
                rows={3}
                className={`${inputClass} resize-y py-3`}
              />
            </div>
          )}

          <p className="rounded-xl bg-[#168447]/[0.06] p-3 text-[10px] leading-relaxed text-[#555]">
            Final product availability, delivery distance and order amount will be confirmed by Rashid Mega Mart. No online payment is collected on this page.
          </p>
        </div>
      </section>

      <aside className="overflow-hidden rounded-2xl border border-[#800020]/15 bg-white shadow-[0_8px_28px_rgba(32,33,36,0.05)] lg:sticky lg:top-24">
        <div className="flex items-center gap-2 bg-[#800020] px-4 py-3 text-white">
          <Package size={17} className="text-[#F7C928]" />
          <h2 className="text-sm font-extrabold">Booking Summary</h2>
        </div>

        <div className="space-y-3 p-4">
          <div className="rounded-xl bg-[#FAF7EF] p-3">
            <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#686868]">
              Your reference ID
            </p>
            <p className="mt-1 text-xl font-black tracking-wider text-[#800020]">
              {draft.ref}
            </p>
          </div>

          <div className="space-y-2 text-[11px]">
            <div className="flex justify-between gap-3">
              <span className="text-[#686868]">Booking type</span>
              <strong className="text-right">{draft.mode === "pickup" ? "Local Pick-up" : "Doorstep Delivery"}</strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#686868]">Selected kit</span>
              <strong className="max-w-[60%] text-right">
                {selectedKit?.name || (draft.kitId === "custom" ? "Custom Kit" : "Not selected")}
              </strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#686868]">Kit price</span>
              <strong>{selectedKit ? money(selectedKit.price) : "To be confirmed"}</strong>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#686868]">Payment</span>
              <strong>{draft.payment}</strong>
            </div>
          </div>

          <div className="border-t border-dashed border-[#800020]/20 pt-3">
            <button
              type="button"
              onClick={copySummary}
              className="flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-[#800020]/20 bg-[#FAF7EF] text-[11px] font-extrabold text-[#800020] transition hover:bg-[#800020]/[0.05]"
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "Summary Copied" : "Copy Booking Summary"}
            </button>

            <button
              type="button"
              onClick={sendWhatsApp}
              disabled={!draft.name.trim() || !/^[6-9]\d{9}$/.test(draft.phone) || !draft.area.trim() || !draft.kitId || (draft.kitId === "custom" && !draft.notes.trim())}
              className="mt-2 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#075b31] bg-gradient-to-b from-[#168447] to-[#106B38] px-3 text-[11px] font-extrabold text-white shadow-[0_4px_0_#084522] transition hover:-translate-y-0.5 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Confirm via WhatsApp</span>
              <ArrowRight size={15} />
            </button>
            <p className="mt-2 text-center text-[9px] leading-relaxed text-[#777]">
              Complete your details to send the booking request.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}