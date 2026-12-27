"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { groceryKits } from "@/data/kits";

const WHATSAPP = "918962531603";

const formatPrice = (price: number) => `₹${price.toLocaleString("en-IN")}`;
const cleanName = (name: string) => name.replace(/^Demo /, "");

/** Works whether a kit item is a plain string or an object. */
function itemLabel(item: unknown) {
  if (typeof item === "string") return item;
  const data = (item ?? {}) as Record<string, unknown>;
  const name = String(data.name ?? data.title ?? "Grocery item");
  const amount = data.quantity ?? data.qty ?? data.weight;
  return amount ? `${name} · ${String(amount)}` : name;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (t: number) => Math.min(1, Math.max(0, t));
const colors = ["#800020", "#168447", "#F7C928", "#106B38"];

const motion = `
@media (prefers-reduced-motion: no-preference) {
  .hero-word { animation: heroWord .8s cubic-bezier(.16,1,.3,1) both; }
  .hero-name { animation: heroName .45s cubic-bezier(.16,1,.3,1) both; }
  .hero-ring { animation: heroRing 18s linear infinite; }
  .hero-confetti { animation: heroConfetti 1.1s cubic-bezier(.15,.7,.3,1) both; }
  .hero-stamp { animation: heroStamp .5s cubic-bezier(.3,1.6,.5,1) both; }
  .hero-shine::after { animation: heroShine 2.8s ease-in-out infinite; }
}
.hero-confetti { opacity: 0; }
.hero-shine::after { content: ""; position: absolute; inset: 0; transform: translateX(-120%);
  background: linear-gradient(100deg, transparent 35%, rgba(255,255,255,.35) 50%, transparent 65%); }
@keyframes heroWord { from { transform: translateY(110%) rotate(4deg); } }
@keyframes heroName { from { opacity: 0; transform: translateY(12px); } }
@keyframes heroRing { to { transform: rotate(360deg); } }
@keyframes heroConfetti {
  0% { opacity: 1; transform: translate(0,0) rotate(0); }
  100% { opacity: 0; transform: translate(var(--x), var(--y)) rotate(400deg); }
}
@keyframes heroStamp { from { opacity: 0; transform: scale(2.4) rotate(-30deg); } }
@keyframes heroShine { 60%, 100% { transform: translateX(120%); } }
`;

type Shape = "sack" | "bottle" | "jar" | "box" | "pouch" | "bar";

// First match wins, so more specific words come first.
const looks: [RegExp, Shape, string][] = [
  [/washing|detergent|nirma|surf/i, "box", "#2563A8"],
  [/soap|sabun/i, "bar", "#D9668B"],
  [/atta|flour|maida|besan|suji/i, "sack", "#C98B45"],
  [/rice|chawal|poha/i, "sack", "#168447"],
  [/\boil\b|\btel\b|ghee/i, "bottle", "#E5A100"],
  [/dal|chana|rajma|matar/i, "jar", "#E0A81E"],
  [/sugar|cheeni|shakkar|salt|namak/i, "pouch", "#3B82C4"],
  [/tea|chai|coffee|biscuit|paste/i, "box", "#800020"],
  [/masala|mirch|haldi|dhaniya|jeera|spice|chilli|turmeric/i, "jar", "#C2410C"],
];

/** A simple drawing of the packet, so each item is recognisable at a glance. */
function ItemArt({ name }: { name: string }) {
  const [, shape, color] = looks.find(([test]) => test.test(name)) ?? [null, "pouch", "#800020"];

  return (
    <svg viewBox="0 0 48 48" className="mx-auto h-11 w-11" aria-hidden="true">
      {shape === "sack" && (
        <>
          <path d="M14 8h20l-3 6c8 6 10 14 9 24q0 6-6 6H14q-6 0-6-6c-1-10 1-18 9-24z" fill={color} />
          <path d="M16 14h16" stroke="#4A2A12" strokeWidth="2.5" />
          <rect x="15" y="24" width="18" height="12" rx="3" fill="#FAF7EF" />
        </>
      )}
      {shape === "bottle" && (
        <>
          <rect x="19" y="3" width="10" height="7" rx="2" fill="#800020" />
          <path d="M19 10h10v5q7 4 7 11v15q0 4-4 4H16q-4 0-4-4V26q0-7 7-11z" fill={color} />
          <rect x="12" y="27" width="24" height="11" fill="#FAF7EF" />
        </>
      )}
      {shape === "jar" && (
        <>
          <rect x="12" y="6" width="24" height="8" rx="3" fill="#800020" />
          <rect x="9" y="13" width="30" height="31" rx="8" fill="#FFF3D6" stroke="#4A2A12" strokeOpacity=".25" />
          <path d="M11 25q13-6 26 0v11q0 6-7 6H18q-7 0-7-6z" fill={color} />
        </>
      )}
      {shape === "box" && (
        <>
          <path d="M10 12l8-7h22l-6 7z" fill={color} opacity=".6" />
          <path d="M34 12l6-7v32l-6 7z" fill={color} opacity=".8" />
          <rect x="10" y="12" width="24" height="32" fill={color} />
          <circle cx="22" cy="28" r="8" fill="#FAF7EF" />
        </>
      )}
      {shape === "pouch" && (
        <>
          <path d="M11 6h26l-2 6 4 30q0 3-3 3H12q-3 0-3-3l4-30z" fill={color} />
          <path d="M13 12h22" stroke="#FAF7EF" strokeWidth="2" />
          <rect x="15" y="22" width="18" height="13" rx="4" fill="#FAF7EF" />
        </>
      )}
      {shape === "bar" && (
        <>
          <rect x="6" y="17" width="36" height="22" rx="10" fill={color} />
          <ellipse cx="24" cy="28" rx="11" ry="6" fill="#FAF7EF" opacity=".8" />
          <circle cx="36" cy="10" r="4" fill={color} opacity=".4" />
        </>
      )}
    </svg>
  );
}

/** Price that rolls to its new value when the kit changes. */
function Price({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const current = useRef(value);

  useEffect(() => {
    const from = current.current;
    let frame = 0;
    let start = 0;
    const step = (now: number) => {
      start ||= now;
      const t = clamp((now - start) / 600);
      current.current = Math.round(from + (value - from) * ease(t));
      setShown(current.current);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{formatPrice(shown)}</>;
}

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [front, setFront] = useState(0);
  const [packing, setPacking] = useState(false);
  const [packed, setPacked] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const bagRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  // Animation values live in a ref so frames never wait for React.
  const motionState = useRef({
    angle: 0,
    target: 0,
    packing: false,
    dragging: false,
    lastX: 0,
    fling: 0,
    idle: 0,
    since: 0,
  });

  const kit = groceryKits[activeIndex] ?? groceryKits[0];
  const items: readonly unknown[] = kit?.items ?? [];
  const count = Math.min(6, items.length);
  const step = count ? (Math.PI * 2) / count : 1;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !count) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = motionState.current;
    // Every new kit starts inside the bag and bursts out into the carousel.
    const progress: number[] = Array(count).fill(reduce ? 0 : 1);
    Object.assign(state, { angle: -2, target: 0, packing: false, idle: 0, since: 0 });

    let frame = 0;
    let last = 0;
    let time = 0;
    let landed = 0;
    let bump = -9;
    let shownFront = -1;
    let visible = true;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(stage);

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const delta = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (!visible) return;
      time += delta;
      state.since += delta;

      if (!state.dragging) {
        state.idle += delta;
        if (!state.packing && !reduce && state.idle > 2.2) {
          state.target -= step;
          state.idle = 0;
        }
        const follow = reduce ? 1 : 1 - Math.exp(-delta * 7);
        state.angle += (state.target - state.angle) * follow;
      }

      const width = stage.clientWidth;
      const height = stage.clientHeight;
      const nearest = ((Math.round(-state.angle / step) % count) + count) % count;
      if (nearest !== shownFront) {
        shownFront = nearest;
        setFront(nearest);
      }

      let inside = 0;
      for (let i = 0; i < count; i++) {
        const chip = chipRefs.current[i];
        if (!chip) continue;
        if (state.since > i * 0.16) {
          const change = reduce ? 1 : delta / 0.65;
          progress[i] = clamp(progress[i] + (state.packing ? change : -change));
        }
        const jump = ease(progress[i]);
        if (progress[i] === 1) inside++;

        const theta = state.angle + i * step;
        const depth = Math.cos(theta);
        const focus = clamp((depth - 0.75) * 4);
        const x = Math.sin(theta) * width * 0.38 * (1 - jump);
        const y =
          (depth * height * 0.24 + height * 0.06) * (1 - jump) -
          height * 0.1 * jump -
          Math.sin(jump * Math.PI) * height * 0.32;
        const scale = (0.76 + depth * 0.2 + focus * 0.16) * (1 - jump * 0.6);

        chip.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) rotate(${Math.sin(theta) * 9 + jump * 220}deg) scale(${scale})`;
        chip.style.opacity = String((0.68 + depth * 0.32) * (1 - clamp((jump - 0.8) * 5)));
        chip.style.zIndex = jump > 0 ? "30" : String(depth > 0 ? 30 + Math.round(depth * 9) : 10);
      }

      if (inside !== landed) {
        if (state.packing && inside > landed) bump = time;
        landed = inside;
        setPacked(inside);
      }

      const age = time - bump;
      const squash = Math.exp(-age * 9) * Math.sin(age * 28) * 0.09;
      if (bagRef.current) {
        const float = reduce ? 0 : Math.sin(time * 1.6) * 4;
        bagRef.current.style.transform = `perspective(700px) translateY(${float}px) rotateY(${reduce ? 0 : Math.sin(state.angle) * 11}deg) scale(${1 + squash}, ${1 - squash})`;
      }
    };

    setPacking(false);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [activeIndex, count, step]);

  if (!kit) return null;

  const href = "slug" in kit ? `/kits/${String(kit.slug)}` : "/kits";
  const message = `Hello Rashid Mega Mart, I want to order the ${cleanName(kit.name)} (${formatPrice(kit.price)}).`;
  const ready = packing && packed >= count;

  function togglePack(next = !packing) {
    Object.assign(motionState.current, { packing: next, since: 0, idle: 0 });
    setPacking(next);
  }

  function turn(direction: number) {
    const state = motionState.current;
    if (packing) togglePack(false);
    state.target = (Math.round(state.target / step) - direction) * step;
    state.idle = -2;
  }

  function grab(event: PointerEvent<HTMLDivElement>) {
    if (packing) return;
    Object.assign(motionState.current, { dragging: true, lastX: event.clientX, fling: 0 });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const state = motionState.current;
    if (!state.dragging) return;
    const dx = event.clientX - state.lastX;
    state.lastX = event.clientX;
    state.fling = dx * 0.06;
    state.angle += dx * 0.012;
  }

  function release() {
    const state = motionState.current;
    if (!state.dragging) return;
    state.dragging = false;
    state.idle = -2;
    state.target = Math.round((state.angle + state.fling) / step) * step;
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="overflow-hidden bg-[radial-gradient(circle_at_50%_28%,#FFFFFF,#FAF7EF_42%,#F1E9D8)] text-[#202124]"
    >
      <style>{motion}</style>
      <div className="mx-auto max-w-md px-4 pb-5 pt-3">
        <h1
          id="hero-heading"
          className="text-center text-[clamp(1.9rem,9vw,2.6rem)] font-black leading-[1.02] tracking-[-0.045em]"
        >
          {["A month of home,", "packed."].map((line, index) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <span
                className={`hero-word block ${index ? "text-[#800020]" : ""}`}
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div
          ref={stageRef}
          onPointerDown={grab}
          onPointerMove={drag}
          onPointerUp={release}
          onPointerCancel={release}
          className="relative isolate h-[min(80vw,36svh)] touch-pan-y select-none"
        >
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[52%] aspect-square h-[76%] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFE17A,#F7C928_60%,#DDAA0B)]" />
            <div className="hero-ring absolute -inset-3 rounded-full border-2 border-dashed border-[#800020]/30" />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-x-[14%] bottom-0 h-[13%] bg-[radial-gradient(closest-side,rgba(74,42,18,0.4),transparent)]"
          />

          <div ref={bagRef} className="absolute inset-x-[12%] bottom-[3%] top-[16%] z-20">
            <Image
              src="/images/Rashid%20Mega%20Mart%20Grocery%20Bag.png"
              alt="Rashid Mega Mart grocery bag"
              fill
              priority
              draggable={false}
              sizes="(max-width: 448px) 76vw, 330px"
              className="object-contain object-bottom"
            />
          </div>

          {items.slice(0, count).map((item, index) => (
            <div
              key={`${activeIndex}-${index}`}
              ref={(node) => {
                chipRefs.current[index] = node;
              }}
              aria-hidden="true"
              style={{ opacity: 0, borderColor: colors[index % colors.length] }}
              className="pointer-events-none absolute left-1/2 top-1/2 w-28 rounded-2xl border-b-[5px] bg-white px-2 py-2 text-center shadow-[0_10px_18px_rgba(74,42,18,0.24)]"
            >
              <ItemArt name={itemLabel(item)} />
              <span className="line-clamp-2 text-[11px] font-black leading-tight">
                {itemLabel(item)}
              </span>
            </div>
          ))}

          {ready && (
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[40%] z-40">
              {Array.from({ length: 22 }, (_, i) => (
                <span
                  key={i}
                  className="hero-confetti absolute h-2.5 w-1.5 rounded-sm"
                  style={
                    {
                      background: colors[i % colors.length],
                      "--x": `${Math.cos(i * 0.286) * (90 + (i % 3) * 35)}px`,
                      "--y": `${Math.sin(i * 0.286) * (80 + (i % 4) * 22)}px`,
                    } as CSSProperties
                  }
                />
              ))}
            </div>
          )}
          {ready && (
            <span className="hero-stamp absolute bottom-[8%] right-1 z-40 -rotate-12 rounded-lg border-[3px] border-[#168447] bg-white px-3 py-1 text-base font-black text-[#106B38]">
              Packed ✓
            </span>
          )}
        </div>

        {/* Carousel controls and the item in front */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous item"
            onClick={() => turn(-1)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white ring-1 ring-[#202124]/10 active:scale-90"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="min-w-0 flex-1 overflow-hidden text-center">
            <p key={`${front}-${packed}-${packing}`} className="hero-name truncate text-sm font-black">
              {packing ? `${packed} of ${count} in the bag` : itemLabel(items[front])}
            </p>
            <div aria-hidden="true" className="mt-1.5 flex justify-center gap-1">
              {items.slice(0, count).map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    (packing ? i < packed : i === front) ? "w-4 bg-[#800020]" : "w-1.5 bg-[#202124]/20"
                  }`}
                />
              ))}
            </div>
          </div>
          <button
            type="button"
            aria-label="Next item"
            onClick={() => turn(1)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white ring-1 ring-[#202124]/10 active:scale-90"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => togglePack()}
          className="hero-shine relative mt-3 min-h-12 w-full overflow-hidden rounded-2xl bg-[#800020] text-sm font-black text-white shadow-[0_5px_0_#4A0012] transition-transform active:translate-y-1"
        >
          {packing ? "Unpack and look again" : "Pack my bag"}
        </button>

        {/* Kit switcher with a sliding highlight */}
        <div
          role="group"
          aria-label="Choose a grocery kit"
          className="relative mt-4 grid rounded-full bg-white p-1 ring-1 ring-[#202124]/10"
          style={{ gridTemplateColumns: `repeat(${groceryKits.length}, minmax(0, 1fr))` }}
        >
          <span
            aria-hidden="true"
            className="absolute bottom-1 left-1 top-1 rounded-full bg-[#202124] transition-transform duration-500 ease-[cubic-bezier(.3,1.4,.5,1)]"
            style={{
              width: `calc((100% - 8px) / ${groceryKits.length})`,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          />
          {groceryKits.map((entry, index) => (
            <button
              key={entry.id}
              type="button"
              aria-pressed={index === activeIndex}
              onClick={() => {
                setActiveIndex(index);
                setShowAll(false);
              }}
              className={`relative min-h-10 truncate px-1 text-xs font-bold transition-colors ${
                index === activeIndex ? "text-white" : ""
              }`}
            >
              {cleanName(entry.name).replace(/ Grocery Kit$/, "")}
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-3">
          <p className="shrink-0 tabular-nums">
            <span className="block text-2xl font-black leading-none text-[#800020]">
              <Price value={kit.price} />
            </span>
            <span className="text-[11px] font-bold">{items.length} items</span>
          </p>
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-13 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#168447] text-sm font-bold text-white shadow-[0_4px_0_#0C4F2A] transition-transform active:translate-y-1"
          >
            <Image src="/Whatsapp-3d.svg" alt="" width={22} height={22} />
            Order on WhatsApp
          </a>
        </div>
        <p className="mt-2 text-center text-[11px] font-bold text-[#106B38]">
          Free delivery up to 5 km
        </p>

        <ul className="mt-3 grid grid-cols-2 gap-1.5">
          {items.slice(0, showAll ? items.length : 6).map((item, index) => {
            const inBag = packing && (index < packed || (index >= count && ready));
            return (
              <li
                key={`${activeIndex}-${index}`}
                className={`hero-name flex min-w-0 items-center gap-2 rounded-lg px-2 py-2 text-[11px] font-bold transition-colors ${
                  inBag ? "bg-[#168447]/15 text-[#106B38]" : "bg-white"
                }`}
                style={{ animationDelay: `${(index % 8) * 0.05}s` }}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-4 w-4 shrink-0 place-items-center rounded-full text-[10px] text-white ${
                    inBag ? "bg-[#168447]" : "bg-[#202124]/15"
                  }`}
                >
                  ✓
                </span>
                <span className="truncate">{itemLabel(item)}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 flex justify-center gap-5 text-xs font-bold text-[#800020] underline underline-offset-4">
          {items.length > 6 && (
            <button type="button" className="min-h-10" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show less" : `See all ${items.length} items`}
            </button>
          )}
          <Link href={href} className="flex min-h-10 items-center">
            Kit details
          </Link>
        </div>
      </div>
    </section>
  );
}