"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/** Render after the page component. */
export default function SotdLayer() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.querySelector("main");
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Smooth scroll, synced with ScrollTrigger
      const lenis = new Lenis({ lerp: 0.09, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);

      // 2. Hero headline lines drift apart on scroll
      root.querySelectorAll<HTMLElement>("h1 > span").forEach((line, i) => {
        gsap.to(line, {
          xPercent: [-6, 7, -3][i] ?? 0,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top top", end: "+=700", scrub: true },
        });
      });

      // 3. Manifesto lights up word by word
      const manifesto = root.querySelector<HTMLElement>(
        '[aria-labelledby="who-we-are-heading"] p'
      );
      const original = manifesto?.textContent ?? "";
      if (manifesto) {
        manifesto.replaceChildren(
          ...original.split(" ").flatMap((word) => {
            const span = document.createElement("span");
            span.textContent = word;
            return [span, document.createTextNode(" ")];
          })
        );
        gsap.fromTo(
          manifesto.children,
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: manifesto, start: "top 85%", end: "bottom 45%", scrub: true },
          }
        );
      }

      // 4. Process rules draw in sequence
      gsap.from('[aria-labelledby="how-we-work-heading"] li', {
        clipPath: "inset(0 100% 0 0)",
        stagger: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: '[aria-labelledby="how-we-work-heading"]',
          start: "top 75%",
          end: "center 50%",
          scrub: 0.5,
        },
      });

      // 5. Marquee leans with scroll velocity
      const skew = gsap.quickTo(".sotd-marquee-track", "skewX", { duration: 0.4 });
      const clamp = gsap.utils.clamp(-14, 14);
      lenis.on("scroll", ({ velocity }: Lenis) => skew(clamp(velocity * -0.6)));

      // 6. Giant footer wordmark rises letter by letter
      const wordmark = wordmarkRef.current;
      if (wordmark) {
        gsap.from(wordmark.children, {
          yPercent: 105,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: { trigger: wordmark, start: "top bottom", end: "bottom bottom", scrub: 0.4 },
        });
      }

      void document.fonts.ready.then(() => ScrollTrigger.refresh());

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        if (manifesto) manifesto.textContent = original;
      };
    }, root);

    // 7. Cursor badge over the project card (mouse only)
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const cursor = cursorRef.current;
      const card = root.querySelector<HTMLElement>("#projects a");
      if (!cursor || !card) return;

      gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0 });
      const x = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
      const y = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
      const move = (e: PointerEvent) => {
        x(e.clientX);
        y(e.clientY);
      };
      const show = () => gsap.to(cursor, { scale: 1, duration: 0.4, ease: "back.out(2)" });
      const hide = () => gsap.to(cursor, { scale: 0, duration: 0.25 });

      window.addEventListener("pointermove", move);
      card.addEventListener("pointerenter", show);
      card.addEventListener("pointerleave", hide);
      return () => {
        window.removeEventListener("pointermove", move);
        card.removeEventListener("pointerenter", show);
        card.removeEventListener("pointerleave", hide);
      };
    }, root);

    return () => mm.revert();
  }, []);

  return (
    <div className="contents">
      <div
        ref={wordmarkRef}
        aria-hidden="true"
        className="flex justify-center overflow-hidden bg-[#20211f] pt-4 font-semibold leading-[0.8] tracking-[-0.06em] text-[#FAF7EF] text-[19vw]"
      >
        {"AL·NOOR".split("").map((char, i) => (
          <span key={i} className={char === "·" ? "text-[#F7C928]" : "inline-block"}>
            {char}
          </span>
        ))}
      </div>

      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] flex h-20 w-20 scale-0 items-center justify-center rounded-full bg-[#F7C928] font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#20211f]"
      >
        Visit ↗
      </div>

      {/* Film grain + focus-dim on the department list */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 opacity-[0.06] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
      <style>{`
        @media (hover: hover) {
          #departments li { transition: opacity .3s; }
          #departments ol:hover li:not(:hover) { opacity: .35 !important; }
        }
      `}</style>
    </div>
  );
}
