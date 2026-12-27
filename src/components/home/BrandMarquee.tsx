"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const CLIENT_ID = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID;

const brands = [
  { name: "Aashirvaad", domain: "aashirvaad.com" },
  { name: "Fortune", domain: "fortunefoods.com" },
  { name: "Tata Sampann", domain: "tatasampann.com" },
  { name: "India Gate", domain: "indiagatefoods.com" },
  { name: "Daawat", domain: "daawat.com" },
  { name: "MDH", domain: "mdhspices.com" },
  { name: "Everest", domain: "everestspices.com" },
  { name: "Amul", domain: "amul.com" },
  { name: "Britannia", domain: "britannia.co.in" },
  { name: "Parle", domain: "parleproducts.com" },
  { name: "Nestlé", domain: "nestle.in" },
  { name: "Tata Tea", domain: "tatatea.com" },
  { name: "Brooke Bond", domain: "brookebond.in" },
];

// Twice over, so the snake is always longer than the screen.
const body = [...brands, ...brands];
const GAP = 132;
const CRUISE = 45; // pixels per second

function BrandLogo({ name, domain }: { name: string; domain: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !CLIENT_ID) {
    return <span className="text-xs font-black text-[#202124]">{name}</span>;
  }

  return (
    <Image
      src={`https://cdn.brandfetch.io/domain/${domain}/theme/dark/logo.png?c=${CLIENT_ID}`}
      alt={name}
      width={140}
      height={40}
      unoptimized
      draggable={false}
      referrerPolicy="origin"
      className="max-h-8 max-w-[88px] object-contain"
      onError={() => setFailed(true)}
    />
  );
}

export default function BrandMarquee() {
  const stageRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<SVGPathElement>(null);
  const stitchRef = useRef<SVGPathElement>(null);
  const nodes = useRef<(HTMLLIElement | null)[]>([]);
  const move = useRef({ offset: 0, speed: CRUISE, x: 0, dragging: false });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let frame = 0;
    let last = 0;
    let time = 0;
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

      const state = move.current;
      if (!state.dragging) {
        const cruise = calm ? 0 : CRUISE;
        state.speed += (cruise - state.speed) * (1 - Math.exp(-delta * 2));
        state.offset += state.speed * delta;
      }
      if (!calm) time += delta;

      const width = stage.clientWidth;
      const middle = stage.clientHeight / 2;
      const total = body.length * GAP;
      const phase = (x: number) => (x + state.offset) / 68 - time * 1.6;
      const wave = (x: number) => middle + Math.sin(phase(x)) * 22;

      let path = `M -20 ${wave(-20)}`;
      for (let x = -8; x <= width + 20; x += 12) path += ` L ${x} ${wave(x)}`;
      spineRef.current?.setAttribute("d", path);
      stitchRef.current?.setAttribute("d", path);

      nodes.current.forEach((node, i) => {
        if (!node) return;
        const x = ((((i * GAP - state.offset) % total) + total) % total) - GAP;
        const tilt = Math.atan(Math.cos(phase(x)) * 0.32) * (180 / Math.PI) * 0.6;
        node.style.transform = `translate3d(${x}px, ${wave(x)}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
        node.style.visibility = x > -GAP && x < width + GAP ? "visible" : "hidden";
      });
    };

    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  function grab(event: PointerEvent<HTMLDivElement>) {
    Object.assign(move.current, { dragging: true, x: event.clientX, speed: 0 });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const state = move.current;
    if (!state.dragging) return;
    const dx = event.clientX - state.x;
    state.x = event.clientX;
    state.offset -= dx;
    state.speed = Math.max(-500, Math.min(500, -dx * 40));
  }

  function release() {
    move.current.dragging = false;
  }

  return (
    <section
      aria-label="Grocery brands available at Rashid Mega Mart"
      className="overflow-hidden bg-[#FAF7EF] py-3"
    >
      <p className="text-center text-sm font-black text-[#800020]">
        Brands you know and trust
      </p>

      <div
        ref={stageRef}
        onPointerDown={grab}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
        className="relative h-28 cursor-grab touch-pan-y select-none"
      >
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full">
          <path ref={spineRef} fill="none" stroke="#800020" strokeWidth="30" strokeLinecap="round" />
          <path ref={stitchRef} fill="none" stroke="#F7C928" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />
        </svg>

        <ul>
          {body.map((brand, index) => (
            <li
              key={`${brand.name}-${index}`}
              ref={(node) => {
                nodes.current[index] = node;
              }}
              aria-hidden={index >= brands.length}
              style={{ visibility: "hidden" }}
              className="absolute left-0 top-0 grid h-12 w-28 place-items-center rounded-full border-2 border-[#F7C928] bg-white shadow-[0_6px_12px_rgba(74,42,18,0.2)] will-change-transform"
            >
              <BrandLogo {...brand} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}