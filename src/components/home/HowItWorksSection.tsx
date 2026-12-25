"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Home,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBasket,
  Smartphone,
  Truck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    eyebrow: "FIRST · YOUR ORDER",
    title: "Tell us what you need.",
    description:
      "Choose your groceries and send your list to us on WhatsApp. Our team confirms your order before preparing it.",
  },
  {
    number: "02",
    eyebrow: "NEXT · WE PREPARE",
    title: "We pick. We check. We pack.",
    description:
      "Our team selects your groceries, checks the items and packs your order carefully before dispatch.",
  },
  {
    number: "03",
    eyebrow: "THEN · ON THE WAY",
    title: "From our store to your door.",
    description:
      "Your order leaves Rashid Mega Mart and heads towards your home. Easy local grocery delivery across Rewa.",
  },
  {
    number: "04",
    eyebrow: "FINALLY · DOORSTEP",
    title: "Delivered right to your home.",
    description:
      "Clean, careful doorstep handover with every bag checked—straight from our neighborhood store to your kitchen.",
  },
];

const orderItems = [
  {
    id: "vegetables",
    name: "Fresh vegetables",
    detail: "Daily essentials",
    defaultUnit: "kg",
    color: "bg-[#168447]/12",
    iconColor: "text-[#168447]",
  },
  {
    id: "fruits",
    name: "Fresh fruits",
    detail: "Handpicked for you",
    defaultUnit: "box",
    color: "bg-[#F7C928]/35",
    iconColor: "text-[#800020]",
  },
  {
    id: "groceries",
    name: "Kitchen groceries",
    detail: "Everyday needs",
    defaultUnit: "box",
    color: "bg-[#800020]/12",
    iconColor: "text-[#800020]",
  },
] as const;

type OrderItemId = (typeof orderItems)[number]["id"];
type OrderUnit = "kg" | "box";

function OrderVisual() {
  const [selectedIds, setSelectedIds] = useState<OrderItemId[]>([
    "vegetables",
    "fruits",
    "groceries",
  ]);
  const [quantities, setQuantities] = useState<Record<OrderItemId, number>>({
    vegetables: 1,
    fruits: 1,
    groceries: 1,
  });
  const [units, setUnits] = useState<Record<OrderItemId, OrderUnit>>({
    vegetables: "kg",
    fruits: "box",
    groceries: "box",
  });

  const toggleItem = (id: OrderItemId) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      setQuantities((q) => ({ ...q, [id]: Math.max(1, q[id] || 1) }));
      return [...prev, id];
    });
  };

  const toggleUnit = (id: OrderItemId) => {
    setUnits((prev) => ({
      ...prev,
      [id]: prev[id] === "kg" ? "box" : "kg",
    }));
  };

  const stepQuantity = (id: OrderItemId, delta: -1 | 1) => {
    const current = quantities[id] ?? 1;
    const isSelected = selectedIds.includes(id);

    if (delta === -1) {
      if (!isSelected) return;
      if (current <= 1) {
        setSelectedIds((prev) => prev.filter((item) => item !== id));
        return;
      }
      setQuantities((q) => ({ ...q, [id]: current - 1 }));
      return;
    }

    const nextQty = Math.min(99, isSelected ? current + 1 : 1);
    setQuantities((q) => ({ ...q, [id]: nextQty }));
    if (!isSelected) {
      setSelectedIds((prev) => [...prev, id]);
    }
  };

  const selectedEntries = orderItems
    .filter((item) => selectedIds.includes(item.id))
    .map((item) => ({
      ...item,
      qty: Math.max(1, quantities[item.id] ?? 1),
      unit: units[item.id] ?? item.defaultUnit,
    }));

  const totalUnits = selectedEntries.reduce((sum, entry) => sum + entry.qty, 0);

  const whatsappHref =
    selectedEntries.length > 0
      ? `https://wa.me/918962531603?text=${encodeURIComponent(
          `Hi Rashid Mega Mart, I would like to order: ${selectedEntries
            .map((entry) => `${entry.name} (${entry.qty} ${entry.unit})`)
            .join(", ")}.`
        )}`
      : undefined;

  return (
    <div className="relative flex h-[242px] w-full items-center justify-center sm:h-[314px] lg:h-[370px]">
      <div className="relative w-[238px] rotate-[-2.5deg] rounded-[28px] border-[7px] border-[#168447] bg-gradient-to-b from-white to-[#FAF7EF] p-3 shadow-[0_28px_65px_rgba(128,0,32,0.22),inset_0_0_0_1px_rgba(255,255,255,0.85)] sm:w-[276px] sm:rounded-[34px] sm:border-[8px] sm:p-4 lg:w-[308px]">
        <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-black/15" />

        <div className="flex items-center gap-2 border-b border-[#800020]/10 pb-2">
          <div className="grid size-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#168447] to-[#0f5c31] text-[10px] font-extrabold tracking-tight text-[#F7C928] shadow-sm">
            RMM
          </div>
          <div>
            <p className="text-[10px] font-bold text-[#202124] sm:text-[11px]">
              Rashid Mega Mart
            </p>
            <p className="text-[8px] text-[#888] sm:text-[9px]">
              Toggle items, units &amp; counts
            </p>
          </div>
          <span className="ml-auto rounded-full bg-[#F7C928]/45 px-2 py-0.5 text-[8px] font-bold tabular-nums text-[#800020]">
            {totalUnits} {totalUnits === 1 ? "unit" : "units"}
          </span>
        </div>

        <div className="mt-2 space-y-1.5">
          {orderItems.map((item) => {
            const active = selectedIds.includes(item.id);
            const qty = quantities[item.id] ?? 1;
            const unit = units[item.id] ?? item.defaultUnit;

            return (
              <div
                key={item.id}
                className={`flex w-full items-center gap-1.5 rounded-xl border px-2 py-1.5 transition-all ${
                  active
                    ? "border-[#168447]/30 bg-white shadow-2xs"
                    : "border-transparent bg-white/45 opacity-65 hover:opacity-90"
                }`}
              >
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleItem(item.id)}
                  className="flex min-w-0 flex-1 items-center gap-1.5 text-left"
                >
                  <div
                    className={`grid size-7 shrink-0 place-items-center rounded-lg ${item.color}`}
                  >
                    <ShoppingBasket size={13} className={item.iconColor} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[9px] font-bold text-[#202124] sm:text-[10px]">
                      {item.name}
                    </p>
                    <p className="truncate text-[8px] text-[#888]">
                      {item.detail}
                    </p>
                  </div>
                  {active ? (
                    <CheckCircle2
                      size={13}
                      className="shrink-0 text-[#168447]"
                    />
                  ) : (
                    <Circle size={13} className="shrink-0 text-[#800020]/35" />
                  )}
                </button>

                <div className="flex shrink-0 items-center gap-1">
                  <div
                    className="flex items-center rounded-lg border border-[#800020]/15 bg-[#FAF7EF]"
                    role="group"
                    aria-label={`${item.name} quantity`}
                  >
                    <button
                      type="button"
                      onClick={() => stepQuantity(item.id, -1)}
                      disabled={!active}
                      aria-label={`Decrease ${item.name} quantity`}
                      className="grid size-5 place-items-center text-[#800020] transition-colors hover:bg-[#800020]/10 disabled:opacity-35"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="min-w-[16px] text-center text-[9px] font-bold tabular-nums text-[#202124]">
                      {active ? qty : 0}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepQuantity(item.id, 1)}
                      aria-label={`Increase ${item.name} quantity`}
                      className="grid size-5 place-items-center text-[#168447] transition-colors hover:bg-[#168447]/15"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleUnit(item.id)}
                    aria-label={`Switch ${item.name} unit, currently ${unit}`}
                    title="Switch unit (kg / box)"
                    className="rounded bg-[#800020]/10 px-1.5 py-0.5 text-[7px] font-bold uppercase text-[#800020] transition-colors hover:bg-[#800020]/20"
                  >
                    {unit}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-2.5 flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#168447] to-[#116937] px-3 py-2 text-white shadow-[0_8px_18px_rgba(22,132,71,0.3)] transition-transform active:scale-[0.98]"
          >
            <Smartphone size={14} />
            <span className="truncate text-[9px] font-semibold sm:text-[10px]">
              Send {selectedEntries.length} list ({totalUnits})
            </span>
            <ArrowUpRight size={13} className="ml-auto shrink-0" />
          </a>
        ) : (
          <div className="mt-2.5 flex items-center justify-center rounded-xl bg-[#800020]/10 px-3 py-2 text-[9px] font-semibold text-[#800020]/70 sm:text-[10px]">
            Tap + to add an item
          </div>
        )}
      </div>

      <div className="absolute -bottom-1 left-2 flex items-center gap-1.5 rounded-full border border-[#800020]/20 bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur sm:bottom-3 sm:px-3.5">
        <span className="size-2 rounded-full bg-[#F7C928] ring-2 ring-[#800020]/30" />
        <span className="text-[8px] font-bold tracking-wide text-[#800020] sm:text-[9px]">
          {totalUnits > 0 ? `${totalUnits} IN LIST` : "PICK ITEMS"}
        </span>
      </div>
    </div>
  );
}

function PackingVisual() {
  return (
    <div className="relative flex h-[228px] w-full max-w-[430px] items-center justify-center rounded-[26px] border border-[#800020]/15 bg-gradient-to-br from-[#FAF7EF] via-[#F7F1E3] to-[#ECE2CE] px-3 shadow-[0_22px_55px_rgba(128,0,32,0.14)] sm:h-[300px] sm:rounded-[32px] lg:h-[350px]">
      <div className="absolute inset-x-[12%] bottom-5 h-10 rounded-[50%] bg-[#800020]/18 blur-xl" />

      <div
        className="relative flex w-full items-end justify-center gap-2.5 sm:gap-4"
        style={{ perspective: "900px" }}
      >
        <div
          className="relative w-[29%] rounded-2xl border border-[#168447]/25 bg-gradient-to-b from-white to-[#E6EFE5] p-2.5 shadow-[0_18px_32px_rgba(22,132,71,0.16)] sm:p-3"
          style={{ transform: "rotateY(14deg) rotateX(4deg)" }}
        >
          <div className="mb-2 flex items-end justify-between gap-1 px-0.5">
            <span className="h-9 w-4 rounded-t-full bg-gradient-to-b from-[#23A65B] to-[#168447] shadow-sm sm:h-12 sm:w-5" />
            <span className="h-7 w-4 rounded-t-full bg-gradient-to-b from-[#FFE066] to-[#F7C928] shadow-sm sm:h-9 sm:w-5" />
            <span className="h-8 w-4 rounded-t-full bg-gradient-to-b from-[#A81635] to-[#800020] shadow-sm sm:h-11 sm:w-5" />
          </div>
          <div className="rounded-xl bg-[#168447] px-2 py-2 text-center text-white shadow-inner">
            <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-white/40" />
            <span className="text-[8px] font-bold tracking-wider sm:text-[9px]">
              PICKED
            </span>
          </div>
        </div>

        <div
          className="relative z-10 w-[40%] rounded-2xl border border-[#800020]/25 bg-gradient-to-b from-[#FBE7A1] via-[#F7C928] to-[#D9A712] p-3 shadow-[0_26px_50px_rgba(128,0,32,0.24)] sm:p-4"
          style={{ transform: "translateZ(26px) rotateX(3deg)" }}
        >
          <div className="relative mx-auto mb-2.5 flex h-20 w-full flex-col items-center justify-center rounded-xl border border-[#800020]/20 bg-[#FAF7EF] shadow-inner sm:h-24">
            <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-r from-[#800020]/20 via-[#FAF7EF]/90 to-[#800020]/20" />
            <PackageCheck size={32} className="text-[#800020] sm:size-9" />
            <span className="mt-1 rounded-full bg-[#800020] px-2 py-0.5 text-[7px] font-bold tracking-widest text-[#FAF7EF] sm:text-[8px]">
              SEALED
            </span>
          </div>
          <div className="flex items-center justify-between text-[8px] font-bold tracking-wider text-[#800020] sm:text-[9px]">
            <span>RMM BOX</span>
            <span>PACKED</span>
          </div>
        </div>

        <div
          className="relative w-[29%] rounded-2xl border border-[#800020]/20 bg-gradient-to-b from-white to-[#F4EFE3] p-2.5 shadow-[0_18px_32px_rgba(128,0,32,0.16)] sm:p-3"
          style={{ transform: "rotateY(-14deg) rotateX(4deg)" }}
        >
          <div className="mx-auto mb-2 h-2 w-8 rounded-full bg-[#800020]" />
          <div className="space-y-1.5 rounded-xl border border-black/5 bg-[#FAF7EF] p-2">
            {[0, 1, 2].map((row) => (
              <div key={row} className="flex items-center gap-1.5">
                <span className="grid size-3.5 place-items-center rounded-full bg-[#168447] text-white">
                  <ShoppingBasket size={9} />
                </span>
                <span className="h-1.5 flex-1 rounded-full bg-[#800020]/20" />
              </div>
            ))}
          </div>
          <p className="mt-2 text-center text-[8px] font-bold tracking-wider text-[#800020] sm:text-[9px]">
            CHECKED
          </p>
        </div>
      </div>

      <div className="absolute left-3 top-3 rounded-full border border-[#168447]/20 bg-white/95 px-3 py-1.5 text-[8px] font-bold tracking-wide text-[#168447] shadow-md backdrop-blur sm:text-[9px]">
        FRESHNESS FIRST
      </div>
      <div className="absolute bottom-3 right-3 rounded-full bg-[#800020] px-3 py-1.5 text-[8px] font-bold text-[#F7C928] shadow-md sm:text-[9px]">
        READY TO GO
      </div>
    </div>
  );
}

function DeliveryMap({
  mapPathRef,
  mapProgressRef,
  markerRef,
  etaTextRef,
  progressBadgeRef,
}: {
  mapPathRef: React.RefObject<SVGPathElement | null>;
  mapProgressRef: React.RefObject<SVGPathElement | null>;
  markerRef: React.RefObject<SVGGElement | null>;
  etaTextRef: React.RefObject<HTMLParagraphElement | null>;
  progressBadgeRef: React.RefObject<HTMLSpanElement | null>;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const etaCardRef = useRef<HTMLDivElement>(null);
  const settersRef = useRef<{
    rotateX: (v: number) => void;
    rotateY: (v: number) => void;
    etaX: (v: number) => void;
    etaY: (v: number) => void;
  } | null>(null);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      gsap.set(board, {
        rotationX: 14,
        rotationY: 0,
        rotateZ: -1.5,
        scale: 1.02,
        transformPerspective: 1000,
      });

      if (prefersReduced) return;

      settersRef.current = {
        rotateX: gsap.quickTo(board, "rotationX", {
          duration: 0.45,
          ease: "power3.out",
        }),
        rotateY: gsap.quickTo(board, "rotationY", {
          duration: 0.45,
          ease: "power3.out",
        }),
        etaX: etaCardRef.current
          ? gsap.quickTo(etaCardRef.current, "x", {
              duration: 0.45,
              ease: "power3.out",
            })
          : () => {},
        etaY: etaCardRef.current
          ? gsap.quickTo(etaCardRef.current, "y", {
              duration: 0.45,
              ease: "power3.out",
            })
          : () => {},
      };
    }, mapRef);

    return () => {
      settersRef.current = null;
      ctx.revert();
    };
  }, []);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.innerWidth < 1024) return;
    const container = mapRef.current;
    const setters = settersRef.current;
    if (!container || !setters) return;

    const rect = container.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    setters.rotateX(14 - normY * 14);
    setters.rotateY(normX * 16);
    setters.etaX(-normX * 8);
    setters.etaY(-normY * 5);

    if (sheenRef.current) {
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      sheenRef.current.style.background = `radial-gradient(360px circle at ${px}% ${py}%, rgba(247,201,40,0.25), rgba(255,255,255,0.18) 45%, transparent 72%)`;
      sheenRef.current.style.opacity = "1";
    }
  };

  const handlePointerLeave = () => {
    const setters = settersRef.current;
    if (setters) {
      setters.rotateX(14);
      setters.rotateY(0);
      setters.etaX(0);
      setters.etaY(0);
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={mapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[236px] w-full max-w-[440px] overflow-hidden rounded-[26px] border border-[#800020]/20 bg-[#EAE5D8] shadow-[0_24px_56px_rgba(128,0,32,0.16)] sm:h-[304px] sm:rounded-[32px] lg:h-[354px]"
      style={{ perspective: "1000px" }}
    >
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 hidden opacity-0 transition-opacity duration-300 lg:block"
      />

      <div
        ref={boardRef}
        className="absolute inset-2.5 overflow-hidden rounded-[20px] border border-white/80 bg-[#F4F0E6] shadow-inner will-change-transform"
        style={{
          transform: "rotateX(14deg) rotateZ(-1.5deg) scale(1.02)",
          transformStyle: "preserve-3d",
        }}
      >
        <svg
          viewBox="0 0 440 280"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Base ground */}
          <rect width="440" height="280" fill="#F4F0E6" />

          {/* Neighborhood blocks */}
          <rect x="18" y="22" width="96" height="62" rx="10" fill="#E6DFCF" />
          <rect x="132" y="18" width="114" height="58" rx="10" fill="#EAE4D6" />
          <rect x="266" y="24" width="154" height="64" rx="10" fill="#E4DDD0" />
          <rect x="24" y="168" width="108" height="78" rx="10" fill="#E7E0D1" />
          <rect x="292" y="156" width="126" height="84" rx="10" fill="#E5DEC9" />

          {/* Parks / green zones */}
          <path
            d="M 152 174 Q 204 162 248 186 Q 232 232 174 228 Q 142 214 152 174 Z"
            fill="#C7E3CE"
          />
          <circle cx="372" cy="118" r="24" fill="#CBE5D2" />

          {/* Secondary streets */}
          <path
            d="M 0 118 Q 160 104 440 132"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 124 0 Q 134 140 116 280"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 278 0 Q 262 142 296 280"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="11"
            strokeLinecap="round"
          />

          {/* Main arterial road */}
          <path
            d="M 28 214 C 105 170, 162 152, 224 128 C 286 104, 336 108, 408 72"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="20"
            strokeLinecap="round"
          />
          <path
            d="M 28 214 C 105 170, 162 152, 224 128 C 286 104, 336 108, 408 72"
            fill="none"
            stroke="#D6CEBE"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />

          {/* Subtle street labels */}
          <text
            x="162"
            y="108"
            fill="#7A7368"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="0.08em"
          >
            GHOGHAR MAIN RD
          </text>
          <text
            x="173"
            y="204"
            fill="#2E7D4F"
            fontSize="8"
            fontWeight="700"
            letterSpacing="0.1em"
          >
            CITY PARK
          </text>

          {/* Route base + scroll-synced progress */}
          <path
            ref={mapPathRef}
            d="M 54 202 C 118 164, 168 150, 224 128 C 282 105, 334 106, 386 76"
            fill="none"
            stroke="#800020"
            strokeOpacity="0.28"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="7 6"
          />
          <path
            ref={mapProgressRef}
            d="M 54 202 C 118 164, 168 150, 224 128 C 282 105, 334 106, 386 76"
            fill="none"
            stroke="#F7C928"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Store origin */}
          <g transform="translate(54 202)">
            <circle r="8" fill="#168447" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle r="2.8" fill="#F7C928" />
          </g>

          {/* Destination pin */}
          <g transform="translate(386 76)">
            <circle r="9" fill="#800020" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle r="3" fill="#F7C928" />
          </g>

          {/* Scroll-driven rider marker */}
          <g ref={markerRef}>
            <circle r="13" fill="#168447" fillOpacity="0.2" />
            <circle r="8.5" fill="#168447" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle r="3" fill="#F7C928" />
          </g>
        </svg>

        <div className="pointer-events-none absolute bottom-[30%] left-[6%] flex items-center gap-1 rounded-full bg-[#168447] px-2.5 py-0.5 text-[8px] font-bold text-white shadow">
          <span className="size-1.5 rounded-full bg-[#F7C928]" />
          STORE
        </div>

        <div className="pointer-events-none absolute right-[6%] top-[14%] flex items-center gap-1 rounded-full bg-[#800020] px-2.5 py-0.5 text-[8px] font-bold text-[#F7C928] shadow">
          <MapPin size={10} />
          HOME
        </div>
      </div>

      <div className="absolute left-3 top-3 z-10 rounded-full border border-[#168447]/20 bg-white/95 px-3 py-1 text-[8px] font-bold tracking-wide text-[#168447] shadow-sm backdrop-blur sm:text-[9px]">
        GHOGHAR · REWA
      </div>

      <div
        ref={etaCardRef}
        className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between rounded-2xl border border-[#800020]/15 bg-white/95 p-2 shadow-lg backdrop-blur will-change-transform sm:p-2.5"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-[#168447]/15 text-[#168447] sm:size-9">
            <Truck size={16} className="sm:size-[18px]" />
          </span>
          <div>
            <p className="text-[9px] font-bold text-[#202124] sm:text-[10px]">
              On the way to your home
            </p>
            <p
              ref={etaTextRef}
              className="text-[8px] tabular-nums text-[#800020] sm:text-[9px]"
            >
              Local delivery · ~24 min
            </p>
          </div>
        </div>
        <span
          ref={progressBadgeRef}
          className="rounded-full bg-[#F7C928]/40 px-2.5 py-1 text-[8px] font-bold tabular-nums text-[#800020]"
        >
          0%
        </span>
      </div>
    </div>
  );
}

function DoorstepCardVisual({
  doorPanelRef,
}: {
  doorPanelRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      className="relative flex h-[236px] w-full max-w-[430px] items-center justify-center overflow-hidden rounded-[26px] border border-[#800020]/15 bg-gradient-to-b from-[#FAF7EF] to-[#EFE5D2] p-4 shadow-[0_24px_56px_rgba(128,0,32,0.14)] sm:h-[308px] sm:rounded-[34px] sm:p-6 lg:h-[356px]"
      style={{ perspective: "950px" }}
    >
      <div className="pointer-events-none absolute inset-x-10 bottom-5 h-10 rounded-[50%] bg-[#800020]/15 blur-2xl" />

      <div
        className="relative flex w-[188px] flex-col items-center sm:w-[244px] lg:w-[258px]"
        style={{ transform: "rotateX(5deg) translateZ(16px)" }}
      >
        <div className="relative h-11 w-[112%] rounded-t-[22px] bg-gradient-to-b from-[#9E1432] to-[#800020] shadow-[0_12px_24px_rgba(128,0,32,0.24)] sm:h-14 sm:rounded-t-[26px]">
          <div className="mx-auto mt-3 flex w-fit items-center gap-1.5 rounded-full bg-[#FAF7EF]/15 px-3 py-0.5 text-[8px] font-bold tracking-[0.2em] text-[#F7C928] sm:mt-4">
            <Home size={10} />
            HOME
          </div>
        </div>

        <div className="relative flex w-full flex-col items-center overflow-hidden rounded-b-[22px] border-x border-b border-[#800020]/15 bg-[#FFFDF9] px-4 pb-4 pt-5 shadow-[0_20px_40px_rgba(128,0,32,0.12)] sm:rounded-b-[26px] sm:px-6 sm:pb-5 sm:pt-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-7 bg-gradient-to-b from-[#800020]/22 via-[#800020]/8 to-transparent sm:h-8"
          />

          <div
            className="relative flex h-20 w-24 flex-col items-center justify-end rounded-t-[18px] border border-[#800020]/15 bg-gradient-to-b from-[#FDE7A6]/65 via-[#FAF4E8] to-[#F4E6C8] pb-2.5 shadow-[inset_0_5px_10px_rgba(128,0,32,0.12)] sm:h-24 sm:w-28 sm:rounded-t-[20px] sm:pb-3"
            style={{ perspective: "600px" }}
          >
            <div className="grid size-10 place-items-center rounded-2xl bg-[#168447] text-white shadow-[0_10px_20px_rgba(22,132,71,0.28)] sm:size-11">
              <ShoppingBasket size={19} className="sm:size-5" />
            </div>

            <div
              ref={doorPanelRef}
              className="pointer-events-none absolute inset-0 rounded-t-[17px] border border-[#6B001A]/30 bg-gradient-to-b from-[#9E1432] to-[#800020] shadow-md will-change-transform sm:rounded-t-[19px]"
              style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
              }}
            >
              <span className="absolute right-2.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-[#F7C928]" />
            </div>
          </div>

          <div className="mt-2 h-2 w-28 rounded-full bg-[#DFD1B7] sm:h-2.5 sm:w-36" />
        </div>
      </div>

      <div className="absolute bottom-3 right-3 rounded-full bg-[#800020] px-3 py-1 text-[8px] font-bold tracking-[0.14em] text-[#F7C928] shadow-md sm:bottom-4 sm:right-4 sm:px-3.5 sm:py-1.5 sm:text-[9px]">
        AT YOUR DOOR
      </div>
    </div>
  );
}

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const floorRef = useRef<HTMLDivElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const riderRef = useRef<SVGGElement>(null);
  const riderBounceRef = useRef<SVGGElement>(null);
  const rearWheelRef = useRef<SVGGElement>(null);
  const frontWheelRef = useRef<SVGGElement>(null);
  const shadowRef = useRef<SVGEllipseElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const lastStepRef = useRef(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const tiltRefs = useRef<(HTMLDivElement | null)[]>([]);
  const glareRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tiltSetters = useRef<
    Array<{
      setRotateX: (v: number) => void;
      setRotateY: (v: number) => void;
    } | null>
  >([]);

  const mapPathRef = useRef<SVGPathElement | null>(null);
  const mapProgressRef = useRef<SVGPathElement | null>(null);
  const markerRef = useRef<SVGGElement | null>(null);
  const etaTextRef = useRef<HTMLParagraphElement | null>(null);
  const progressBadgeRef = useRef<HTMLSpanElement | null>(null);
  const doorPanelRef = useRef<HTMLDivElement | null>(null);

  const [activeStep, setActiveStep] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const track = trackRef.current;
      const route = routeRef.current;
      const section = sectionRef.current;
      if (!track || !route || !section) return;

      const isDesktop = () => window.innerWidth >= 1024;
      const stepCount = steps.length;
      const lastStepIdx = stepCount - 1;

      tiltSetters.current = tiltRefs.current.map((el) => {
        if (!el) return null;
        return {
          setRotateX: gsap.quickTo(el, "rotationX", {
            duration: 0.45,
            ease: "power3.out",
          }),
          setRotateY: gsap.quickTo(el, "rotationY", {
            duration: 0.45,
            ease: "power3.out",
          }),
        };
      });

      const cardQuickSetters = cardRefs.current.map((card) => {
        if (!card) return null;
        return {
          rotateY: gsap.quickSetter(card, "rotationY", "deg"),
          z: gsap.quickSetter(card, "z", "px"),
          scale: gsap.quickSetter(card, "scale"),
          opacity: gsap.quickSetter(card, "opacity"),
        };
      });

      const pathLength = route.getTotalLength();
      gsap.set(route, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      const mapPath = mapPathRef.current;
      const mapProgress = mapProgressRef.current;
      const mapMarker = markerRef.current;
      const mapPathLength = mapPath ? mapPath.getTotalLength() : 0;
      if (mapProgress && mapPathLength > 0) {
        gsap.set(mapProgress, {
          strokeDasharray: mapPathLength,
          strokeDashoffset: mapPathLength,
        });
      }

      const setRiderAtProgress = (p: number) => {
        const clamped = Math.max(0, Math.min(1, p));

        if (riderRef.current) {
          const pt = route.getPointAtLength(pathLength * clamped);
          const next = route.getPointAtLength(
            Math.min(pathLength, pathLength * clamped + 8)
          );
          const angle =
            (Math.atan2(next.y - pt.y, next.x - pt.x) * 180) / Math.PI;
          gsap.set(riderRef.current, {
            x: pt.x,
            y: pt.y,
            rotation: angle,
            transformOrigin: "0 0",
          });
        }

        if (mapPath && mapMarker && mapPathLength > 0) {
          const legProgress = Math.max(
            0,
            Math.min(1, (clamped - 0.5) / 0.5)
          );
          const pt = mapPath.getPointAtLength(mapPathLength * legProgress);
          const ahead = mapPath.getPointAtLength(
            Math.min(mapPathLength, mapPathLength * legProgress + 10)
          );
          const angle =
            (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
          gsap.set(mapMarker, {
            x: pt.x,
            y: pt.y,
            rotation: angle,
            transformOrigin: "center center",
          });
          if (mapProgress) {
            gsap.set(mapProgress, {
              strokeDashoffset: mapPathLength * (1 - legProgress),
            });
          }

          const pct = Math.round(legProgress * 100);
          const etaMinutes = Math.max(1, Math.round((1 - legProgress) * 24));
          if (progressBadgeRef.current) {
            progressBadgeRef.current.textContent = `${pct}%`;
          }
          if (etaTextRef.current) {
            etaTextRef.current.textContent =
              pct >= 98
                ? "Arriving at your door"
                : `Local delivery · ~${etaMinutes} min`;
          }
        }

        if (doorPanelRef.current) {
          const doorProgress = Math.max(
            0,
            Math.min(1, (clamped - 0.68) / 0.32)
          );
          gsap.set(doorPanelRef.current, {
            rotationY: -62 * doorProgress,
          });
        }
      };
      setRiderAtProgress(0);

      const microCtx = gsap.context(() => {
        if (rearWheelRef.current && frontWheelRef.current) {
          gsap.to([rearWheelRef.current, frontWheelRef.current], {
            rotation: 360,
            duration: 0.72,
            repeat: -1,
            ease: "none",
            transformOrigin: "center center",
          });
        }

        if (riderBounceRef.current) {
          gsap.to(riderBounceRef.current, {
            y: -2.4,
            rotation: -1.4,
            duration: 0.34,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            transformOrigin: "0 9px",
          });
        }

        if (shadowRef.current) {
          gsap.to(shadowRef.current, {
            scaleX: 0.86,
            opacity: 0.14,
            duration: 0.34,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            transformOrigin: "center center",
          });
        }
      }, section);

      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      const snapPoints = steps.map((_, idx) => idx / lastStepIdx);
      const flickVelocityThreshold = 450;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: (value, self) => {
              const velocity = self?.getVelocity() ?? 0;
              const currentIndex = Math.round(value * lastStepIdx);

              if (Math.abs(velocity) > flickVelocityThreshold) {
                const direction = velocity > 0 ? 1 : -1;
                const nextIndex = Math.min(
                  lastStepIdx,
                  Math.max(0, currentIndex + direction)
                );
                return snapPoints[nextIndex];
              }

              return gsap.utils.snap(snapPoints, value);
            },
            directional: true,
            duration: { min: 0.22, max: 0.55 },
            delay: 0.04,
            ease: "power3.out",
            inertia: true,
          },
          onUpdate: (self) => {
            if (self.progress > 0.02) {
              setHasScrolled((prev) => (prev ? prev : true));
            }

            const stepIdx = Math.min(
              lastStepIdx,
              Math.round(self.progress * lastStepIdx)
            );
            if (lastStepRef.current !== stepIdx) {
              lastStepRef.current = stepIdx;
              setActiveStep(stepIdx);
            }

            setRiderAtProgress(self.progress);

            const desktop = isDesktop();
            const maxAngle = desktop ? 18 : 10;
            const maxZ = desktop ? 110 : 40;
            const maxScaleDrop = desktop ? 0.06 : 0.03;

            cardQuickSetters.forEach((setters, idx) => {
              if (!setters) return;
              const center = idx / lastStepIdx;
              const delta = Math.max(
                -1.15,
                Math.min(1.15, (self.progress - center) * lastStepIdx)
              );
              const abs = Math.abs(delta);

              setters.rotateY(delta * -maxAngle);
              setters.z(-abs * maxZ);
              setters.scale(1 - abs * maxScaleDrop);
              setters.opacity(1 - abs * 0.22);
            });
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger ?? null;

      tl.to(track, { x: () => -getScrollDistance(), ease: "none" }, 0);
      tl.to(route, { strokeDashoffset: 0, ease: "none" }, 0);

      if (floorRef.current) {
        tl.to(floorRef.current, { xPercent: -18, ease: "none" }, 0);
      }

      if (watermarkRef.current) {
        tl.to(watermarkRef.current, { xPercent: -30, ease: "none" }, 0);
      }

      if (progressBarRef.current) {
        tl.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          { scaleX: 1, transformOrigin: "left center", ease: "none" },
          0
        );
      }

      return () => {
        scrollTriggerRef.current = null;
        tl.kill();
        microCtx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  const jumpToStep = (index: number) => {
    const st = scrollTriggerRef.current;
    if (!st) return;
    const targetProgress = index / (steps.length - 1);
    const targetScroll = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  const handleCardPointerMove = (
    index: number,
    e: ReactPointerEvent<HTMLDivElement>
  ) => {
    if (e.pointerType !== "mouse" || window.innerWidth < 1024) return;
    const setters = tiltSetters.current[index];
    const tiltEl = tiltRefs.current[index];
    const glareEl = glareRefs.current[index];
    if (!setters || !tiltEl) return;

    const rect = tiltEl.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    setters.setRotateY(normX * 16);
    setters.setRotateX(-normY * 16);

    if (glareEl) {
      const px = ((e.clientX - rect.left) / rect.width) * 100;
      const py = ((e.clientY - rect.top) / rect.height) * 100;
      glareEl.style.background = `radial-gradient(500px circle at ${px}% ${py}%, rgba(247,201,40,0.28), rgba(255,255,255,0.35) 42%, transparent 72%)`;
      glareEl.style.opacity = "1";
    }
  };

  const handleCardPointerLeave = (index: number) => {
    const setters = tiltSetters.current[index];
    const glareEl = glareRefs.current[index];
    if (setters) {
      setters.setRotateX(0);
      setters.setRotateY(0);
    }
    if (glareEl) {
      glareEl.style.opacity = "0";
    }
  };

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#FAF7EF]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] overflow-hidden opacity-55"
        style={{ perspective: "900px" }}
      >
        <div
          ref={floorRef}
          className="h-full w-[160%] origin-bottom"
          style={{
            transform: "rotateX(68deg) translateY(14%)",
            backgroundImage:
              "linear-gradient(to right, rgba(128,0,32,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,132,71,0.14) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0))",
          }}
        />
      </div>

      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[28vw] font-bold tracking-[-0.04em] text-[#800020]/[0.04] lg:text-[22vw]"
      >
        ORDER · PACK · DELIVER · HOME
      </div>

      <div className="relative z-10 flex min-h-[100svh] w-full flex-col justify-between overflow-hidden">
        <div className="flex flex-col justify-between gap-2.5 px-5 pt-6 sm:px-8 sm:pt-8 lg:flex-row lg:items-end lg:px-14 lg:pt-10">
          <div>
            <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.22em] text-[#168447] sm:mb-2 sm:text-xs">
              A simple journey · From us to you
            </p>
            <h2 className="text-[clamp(1.65rem,4.5vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-[#202124]">
              Your groceries.{" "}
              <span className="font-serif italic font-normal text-[#800020]">
                Our responsibility.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 lg:flex-col lg:items-end">
            <button
              type="button"
              onClick={() =>
                jumpToStep(Math.min(steps.length - 1, activeStep + 1))
              }
              className={`inline-flex items-center gap-2 rounded-full border border-[#800020]/25 bg-[#F7C928] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#800020] shadow-sm transition-all duration-300 ${
                hasScrolled ? "opacity-75" : "animate-pulse"
              }`}
            >
              Scroll to travel
              <ArrowRight size={13} />
            </button>
            <p className="hidden max-w-xs text-xs leading-5 text-[#686868] lg:block lg:text-right">
              Every scroll step moves the 3D world forward—from store to home.
            </p>
          </div>
        </div>

        <div
          className="relative flex flex-1 items-center py-5 sm:py-7"
          style={{ perspective: "1300px" }}
        >
          <div
            ref={trackRef}
            className="relative flex w-[400vw] items-center"
            style={{ transformStyle: "preserve-3d" }}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 4000 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute left-0 top-1/2 z-[1] h-44 w-[400vw] -translate-y-1/2 sm:h-64"
            >
              <path
                d="M 150 220 C 520 220, 740 80, 1250 120 S 1950 250, 2600 140 S 3350 70, 3850 180"
                fill="none"
                stroke="#800020"
                strokeOpacity="0.18"
                strokeWidth="3"
                strokeDasharray="10 12"
                vectorEffect="non-scaling-stroke"
              />
              <path
                ref={routeRef}
                d="M 150 220 C 520 220, 740 80, 1250 120 S 1950 250, 2600 140 S 3350 70, 3850 180"
                fill="none"
                stroke="#F7C928"
                strokeWidth="6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <g ref={riderRef}>
                <ellipse
                  ref={shadowRef}
                  cx="0"
                  cy="14"
                  rx="22"
                  ry="5"
                  fill="#800020"
                  opacity="0.22"
                />
                <g ref={riderBounceRef}>
                  <g
                    stroke="#F7C928"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity="0.85"
                  >
                    <line x1="-34" y1="-2" x2="-24" y2="-2" />
                    <line x1="-38" y1="4" x2="-27" y2="4" />
                  </g>
                  <g>
                    <g ref={rearWheelRef} transform="translate(-13 9)">
                      <circle
                        cx="0"
                        cy="0"
                        r="7"
                        fill="#202124"
                        stroke="#FAF7EF"
                        strokeWidth="2"
                      />
                      <line
                        x1="-5"
                        y1="0"
                        x2="5"
                        y2="0"
                        stroke="#F7C928"
                        strokeWidth="1.2"
                        opacity="0.7"
                      />
                      <line
                        x1="0"
                        y1="-5"
                        x2="0"
                        y2="5"
                        stroke="#F7C928"
                        strokeWidth="1.2"
                        opacity="0.7"
                      />
                      <circle cx="0" cy="0" r="2.2" fill="#F7C928" />
                    </g>
                    <g ref={frontWheelRef} transform="translate(14 9)">
                      <circle
                        cx="0"
                        cy="0"
                        r="7"
                        fill="#202124"
                        stroke="#FAF7EF"
                        strokeWidth="2"
                      />
                      <line
                        x1="-5"
                        y1="0"
                        x2="5"
                        y2="0"
                        stroke="#F7C928"
                        strokeWidth="1.2"
                        opacity="0.7"
                      />
                      <line
                        x1="0"
                        y1="-5"
                        x2="0"
                        y2="5"
                        stroke="#F7C928"
                        strokeWidth="1.2"
                        opacity="0.7"
                      />
                      <circle cx="0" cy="0" r="2.2" fill="#F7C928" />
                    </g>
                  </g>
                  <rect
                    x="-22"
                    y="-10"
                    width="15"
                    height="13"
                    rx="3"
                    fill="#F7C928"
                    stroke="#800020"
                    strokeWidth="2"
                  />
                  <path
                    d="M-18 -3.5H-11"
                    stroke="#168447"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M-15 6H-3L5 -2H11L15 6H9C7 2 2 2 -1 6H-15Z"
                    fill="#800020"
                    stroke="#FAF7EF"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5 -2L8 -11H13"
                    fill="none"
                    stroke="#800020"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 -9L28 -14L28 -2Z"
                    fill="#F7C928"
                    opacity="0.32"
                  />
                  <circle cx="14" cy="-8" r="2.4" fill="#F7C928" />
                  <path
                    d="M-4 -4L1 -12L8 -10"
                    fill="none"
                    stroke="#168447"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="2"
                    cy="-16"
                    r="4.5"
                    fill="#168447"
                    stroke="#FAF7EF"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M4 -17H7"
                    stroke="#F7C928"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            </svg>

            {steps.map((item, index) => (
              <div
                key={item.number}
                className="flex w-screen shrink-0 items-center justify-center px-5 sm:px-10 lg:px-16"
              >
                <article
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative z-10 w-full max-w-6xl will-change-transform"
                >
                  <div
                    ref={(el) => {
                      tiltRefs.current[index] = el;
                    }}
                    onPointerMove={(e) => handleCardPointerMove(index, e)}
                    onPointerLeave={() => handleCardPointerLeave(index)}
                    style={{
                      transformStyle: "preserve-3d",
                      perspective: "1100px",
                    }}
                    className="relative flex w-full flex-col items-center gap-6 overflow-hidden rounded-[28px] border border-[#800020]/15 bg-white/80 p-5 shadow-[0_26px_75px_rgba(128,0,32,0.1)] backdrop-blur-sm will-change-transform sm:gap-7 sm:rounded-[32px] sm:p-7 lg:flex-row lg:justify-center lg:gap-16 lg:rounded-[36px] lg:p-12"
                  >
                    <div
                      ref={(el) => {
                        glareRefs.current[index] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 hidden opacity-0 transition-opacity duration-300 lg:block"
                    />

                    <div
                      style={{ transform: "translateZ(20px)" }}
                      className="relative z-10 w-full max-w-md"
                    >
                      <div className="mb-2.5 flex items-center gap-2.5 sm:mb-3 sm:gap-3">
                        <span className="grid size-8 place-items-center rounded-full border border-[#800020]/30 bg-[#F7C928]/35 text-[10px] font-bold text-[#800020] sm:size-10 sm:text-xs">
                          {item.number}
                        </span>
                        <span className="text-[9px] font-bold tracking-[0.16em] text-[#168447] sm:text-[10px]">
                          {item.eyebrow}
                        </span>
                      </div>

                      <h3 className="text-[clamp(1.5rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#202124]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-5 text-[#686868] sm:mt-3 sm:text-sm sm:leading-6 lg:text-base lg:leading-7">
                        {item.description}
                      </p>
                    </div>

                    <div
                      style={{ transform: "translateZ(36px)" }}
                      className="relative z-10 flex w-full max-w-md items-center justify-center"
                    >
                      {index === 0 && <OrderVisual />}
                      {index === 1 && <PackingVisual />}
                      {index === 2 && (
                        <DeliveryMap
                          mapPathRef={mapPathRef}
                          mapProgressRef={mapProgressRef}
                          markerRef={markerRef}
                          etaTextRef={etaTextRef}
                          progressBadgeRef={progressBadgeRef}
                        />
                      )}
                      {index === 3 && (
                        <DoorstepCardVisual doorPanelRef={doorPanelRef} />
                      )}
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3.5 border-t border-[#800020]/15 bg-[#FAF7EF]/92 px-5 pb-6 pt-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-5 lg:px-14 lg:py-6">
          <div className="flex items-center justify-between gap-4 sm:justify-start">
            <span className="text-xs font-bold tabular-nums tracking-[0.18em] text-[#800020]">
              0{activeStep + 1}{" "}
              <span className="font-normal text-[#999]">/ 04</span>
            </span>

            <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-[#800020]/15 sm:w-40 sm:flex-none lg:w-48">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-gradient-to-r from-[#168447] via-[#F7C928] to-[#800020]"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {steps.map((s, i) => (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => jumpToStep(i)}
                  aria-label={`Jump to step ${s.number}`}
                  className={`h-2 rounded-full transition-all ${
                    i === activeStep ? "w-5 bg-[#800020]" : "w-2 bg-[#168447]/35"
                  }`}
                />
              ))}
            </div>
          </div>

          <a
            href="https://wa.me/918962531603"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#168447] px-5 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(22,132,71,0.24)] transition-all duration-300 hover:bg-[#800020] sm:px-6 sm:text-sm"
          >
            Order on WhatsApp
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-4"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
