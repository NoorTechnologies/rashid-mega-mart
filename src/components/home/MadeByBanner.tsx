"use client";

import React, { useEffect, useRef, useState } from "react";

type MadeByBannerProps = {
  className?: string;
  compact?: boolean;
  href?: string;
  logoSrc?: string;
  onCtaClick?: () => void;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  color: string;
  shape: "rect" | "diamond" | "spark" | "ring";
  life: number;
  maxLife: number;
  drag: number;
  gravity: number;
  trail?: { x: number; y: number }[];
};

const CELEBRATION_COLORS = [
  "#800020",
  "#168447",
  "#F7C928",
  "#08B9AD",
  "#FF765D",
  "#06B6D4",
  "#9333EA",
];

export default function MadeByBanner({
  className = "",
  compact = false,
  href = "#contact",
  logoSrc = "/Noor/Stamp.png",
  onCtaClick,
}: MadeByBannerProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const logoLinkRef = useRef<HTMLAnchorElement>(null);
  const rafRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const burstTriggeredRef = useRef(false);

  const [revealed, setRevealed] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [shockwaveKey, setShockwaveKey] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [istTime, setIstTime] = useState("12:46 AM");
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const [logoOffset, setLogoOffset] = useState({ x: 0, y: 0 });

  const spawnCelebrationBurst = (
    originXRatio = 0.5,
    originYRatio = 0.45,
    intensity = 1,
    mode: "radial" | "cannon-left" | "cannon-right" = "radial"
  ) => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const rect = section.getBoundingClientRect();
    const isMobile = window.innerWidth < 640;
    const total = Math.round((isMobile ? 55 : 120) * intensity);

    const cx = rect.width * originXRatio;
    const cy = rect.height * originYRatio;

    const next: Particle[] = [];
    for (let i = 0; i < total; i++) {
      let angle = Math.random() * Math.PI * 2;
      let speed = (isMobile ? 3 : 4.8) + Math.random() * (isMobile ? 5.5 : 9.5);

      if (mode === "cannon-left") {
        angle = -Math.PI * 0.36 + (Math.random() - 0.5) * 0.55;
        speed = (isMobile ? 6 : 9.5) + Math.random() * 5.5;
      } else if (mode === "cannon-right") {
        angle = -Math.PI * 0.64 + (Math.random() - 0.5) * 0.55;
        speed = (isMobile ? 6 : 9.5) + Math.random() * 5.5;
      }

      const shapes: Particle["shape"][] = ["rect", "diamond", "spark", "ring"];
      const shape = shapes[i % shapes.length];

      next.push({
        x: cx + (Math.random() - 0.5) * 28,
        y: cy + (Math.random() - 0.5) * 16,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (mode === "radial" ? 2.5 : 1.4),
        size: (isMobile ? 4 : 5.5) + Math.random() * 6.5,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.3,
        color: CELEBRATION_COLORS[i % CELEBRATION_COLORS.length],
        shape,
        life: 0,
        maxLife: 70 + Math.random() * 54,
        drag: 0.974,
        gravity: 0.16 + Math.random() * 0.08,
        trail: shape === "spark" ? [] : undefined,
      });
    }

    particlesRef.current = [...particlesRef.current.slice(-280), ...next];
    setCelebrating(true);
    setShockwaveKey((k) => k + 1);

    if (!rafRef.current) {
      const render = () => {
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = section.clientWidth;
        const h = section.clientHeight;
        if (
          canvas.width !== Math.floor(w * dpr) ||
          canvas.height !== Math.floor(h * dpr)
        ) {
          canvas.width = Math.floor(w * dpr);
          canvas.height = Math.floor(h * dpr);
        }

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        const alive: Particle[] = [];
        for (const p of particlesRef.current) {
          p.life += 1;
          if (p.life >= p.maxLife) continue;

          if (p.trail) {
            p.trail.push({ x: p.x, y: p.y });
            if (p.trail.length > 5) p.trail.shift();
          }

          p.vx *= p.drag;
          p.vy = p.vy * p.drag + p.gravity;
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.vr;

          const progress = p.life / p.maxLife;
          const alpha =
            progress < 0.7 ? 1 : Math.max(0, 1 - (progress - 0.7) / 0.3);

          if (p.trail && p.trail.length > 1) {
            ctx.save();
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = alpha * 0.42;
            ctx.lineWidth = Math.max(1.5, p.size * 0.24);
            ctx.beginPath();
            ctx.moveTo(p.trail[0].x, p.trail[0].y);
            for (let t = 1; t < p.trail.length; t++) {
              ctx.lineTo(p.trail[t].x, p.trail[t].y);
            }
            ctx.stroke();
            ctx.restore();
          }

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.strokeStyle = p.color;

          if (p.shape === "rect") {
            ctx.fillRect(-p.size * 0.7, -p.size * 0.3, p.size * 1.4, p.size * 0.6);
          } else if (p.shape === "diamond") {
            ctx.beginPath();
            ctx.moveTo(0, -p.size * 0.75);
            ctx.lineTo(p.size * 0.55, 0);
            ctx.lineTo(0, p.size * 0.75);
            ctx.lineTo(-p.size * 0.55, 0);
            ctx.closePath();
            ctx.fill();
          } else if (p.shape === "ring") {
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.32, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
          alive.push(p);
        }

        particlesRef.current = alive;
        if (alive.length > 0) {
          rafRef.current = requestAnimationFrame(render);
        } else {
          rafRef.current = null;
          setCelebrating(false);
        }
      };

      rafRef.current = requestAnimationFrame(render);
    }
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          if (!reduced && !burstTriggeredRef.current) {
            burstTriggeredRef.current = true;
            spawnCelebrationBurst(0.5, 0.46, 1.25, "radial");
            window.setTimeout(
              () => spawnCelebrationBurst(0.1, 0.88, 0.95, "cannon-left"),
              180
            );
            window.setTimeout(
              () => spawnCelebrationBurst(0.9, 0.88, 0.95, "cannon-right"),
              320
            );
          }
          observer.disconnect();
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const tick = () => {
      try {
        const now = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setIstTime(now.toUpperCase());
      } catch {
        setIstTime("IST");
      }
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  const onSectionMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
      active: true,
    });
  };

  const onLogoMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = logoLinkRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    setLogoOffset({
      x: Math.max(-8, Math.min(8, dx)),
      y: Math.max(-8, Math.min(8, dy)),
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={onSectionMove}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      onClick={(e) => {
        const section = sectionRef.current;
        if (!section) return;
        const r = section.getBoundingClientRect();
        spawnCelebrationBurst(
          (e.clientX - r.left) / r.width,
          (e.clientY - r.top) / r.height,
          1,
          "radial"
        );
      }}
      aria-label="Made by Al Noor Technologies"
      data-revealed={revealed ? "true" : "false"}
      data-celebrating={celebrating ? "true" : "false"}
      className={`sotd-ribbon-stage group relative isolate cursor-pointer overflow-hidden border-y border-[#0E0F12]/15 bg-[#F8F6F1] px-4 text-center sm:px-6 ${
        compact ? "py-9 sm:py-12" : "py-12 sm:py-18 lg:py-20"
      } ${className}`}
    >
      {/* Celebration Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

      {/* Shockwave Ring */}
      {shockwaveKey > 0 && (
        <div
          key={shockwaveKey}
          aria-hidden="true"
          className="shockwave-ring pointer-events-none absolute left-1/2 top-1/2 z-10 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#08B9AD]"
        />
      )}

      {/* Flowing Ribbons BG (Untouched SVG) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-75 sm:opacity-100"
      >
        <defs>
          <linearGradient id="ribbonBurgundy" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7A001E" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#A6192E" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#F8F6F1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbonGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E5A91C" stopOpacity="0.88" />
            <stop offset="60%" stopColor="#F7D05A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F8F6F1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ribbonEmerald" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#146C3B" stopOpacity="0.72" />
            <stop offset="65%" stopColor="#168447" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F8F6F1" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M-60,-20 C160,110 260,30 490,-40 L490,70 C270,120 140,210 -60,290 Z"
          fill="url(#ribbonBurgundy)"
          className="ribbon-drift-slow"
        />
        <path
          d="M-60,150 C140,120 270,35 450,-40 L475,-40 C295,55 160,155 -60,210 Z"
          fill="url(#ribbonGold)"
        />
        <path
          d="M960,-40 C1150,90 1300,60 1500,-10 L1500,155 C1290,115 1130,175 960,250 Z"
          fill="url(#ribbonEmerald)"
          className="ribbon-drift-reverse"
        />
        <path
          d="M940,560 C1150,430 1280,465 1500,340 L1500,560 Z"
          fill="url(#ribbonBurgundy)"
          className="ribbon-drift-slow"
        />
        <path
          d="M960,560 C1170,455 1310,410 1500,305 L1500,350 C1325,445 1190,505 1030,560 Z"
          fill="url(#ribbonGold)"
        />
        <path
          d="M-60,370 C140,465 280,470 460,560 L-60,560 Z"
          fill="url(#ribbonEmerald)"
        />
      </svg>

      {/* Colorful Cursor-Tracking Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden transition-opacity duration-500 sm:block"
        style={{
          opacity: spotlight.active ? 1 : 0.45,
          background: `radial-gradient(600px circle at ${spotlight.x}% ${spotlight.y}%, rgba(8, 185, 173, 0.2), rgba(247, 201, 40, 0.16) 38%, rgba(255, 118, 93, 0.1) 62%, transparent 78%)`,
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        {/* Middle Circular Logo with Colorful Ring */}
        <div className="reveal-mask mb-3.5 flex items-center justify-center sm:mb-5">
          <a
            ref={logoLinkRef}
            href={href}
            onClick={(e) => {
              e.stopPropagation();
              spawnCelebrationBurst(0.5, 0.4, 1.2, "radial");
              onCtaClick?.();
            }}
            onMouseMove={onLogoMove}
            onMouseLeave={() => setLogoOffset({ x: 0, y: 0 })}
            style={{
              transform: `translate3d(${logoOffset.x}px, ${logoOffset.y}px, 0)`,
            }}
            aria-label="Al Noor Technologies"
            className="logo-glow inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#800020] via-[#F7C928] to-[#08B9AD] p-[3px] shadow-[0_12px_30px_rgba(8,185,173,0.28)] transition-transform duration-300 hover:scale-105 sm:h-20 sm:w-20"
          >
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white">
              {!logoError ? (
                <img
                  src={logoSrc}
                  alt="Al Noor Technologies Logo"
                  onError={() => setLogoError(true)}
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                <span className="google-ui-font bg-gradient-to-r from-[#800020] via-[#08B9AD] to-[#168447] bg-clip-text text-sm font-black tracking-tight text-transparent">
                  ANT
                </span>
              )}
            </div>
          </a>
        </div>

        {/* Colorful Single-Line Signature Wordmark with Light Black Outline */}
        <div className="reveal-mask w-full">
          <h2 className="al-noor-colorful mx-auto select-none whitespace-nowrap text-[clamp(1.9rem,7.8vw,5.8rem)] leading-[1.12]">
            Al Noor Technologies
          </h2>
        </div>

        {/* Animated Signature Underline (Untouched SVG) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 760 40"
          className="mt-1.5 h-4 w-full max-w-[230px] overflow-visible sm:mt-2 sm:h-6 sm:max-w-md"
        >
          <defs>
            <linearGradient id="sigStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#146C3B" />
              <stop offset="50%" stopColor="#F7C928" />
              <stop offset="100%" stopColor="#800020" />
            </linearGradient>
          </defs>
          <path
            d="M70 26 C275 12, 485 12, 690 26"
            fill="none"
            stroke="url(#sigStroke)"
            strokeWidth="2"
            strokeLinecap="round"
            className="sig-swoosh"
          />
        </svg>

        {!compact && (
          <div className="google-ui-font reveal-mask mt-3 flex flex-wrap items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] sm:text-xs">
            <span className="rounded-full border border-[#800020]/25 bg-[#800020]/10 px-3 py-1 text-[#800020]">
              Digital Solutions
            </span>
            <span className="rounded-full border border-[#08B9AD]/30 bg-[#08B9AD]/12 px-3 py-1 text-[#067F7C]">
              Software
            </span>
            <span className="rounded-full border border-[#168447]/30 bg-[#168447]/12 px-3 py-1 text-[#146C3B]">
              Technology Education
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0E0F12] via-[#1B2430] to-[#0E0F12] px-3 py-1 font-extrabold tabular-nums text-[#F7C928] shadow-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#08B9AD]" />
              IST {istTime}
            </span>
          </div>
        )}
      </div>

      <style jsx>{`
        .google-ui-font {
          font-family: "Plus Jakarta Sans", "Inter", "Roboto", -apple-system,
            BlinkMacSystemFont, sans-serif;
        }

        .reveal-mask {
          clip-path: inset(100% 0% 0% 0%);
          transform: translateY(18px);
          opacity: 0;
          transition:
            clip-path 0.85s cubic-bezier(0.16, 1, 0.3, 1),
            transform 0.85s cubic-bezier(0.16, 1, 0.3, 1),
            opacity 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sotd-ribbon-stage[data-revealed="true"] .reveal-mask {
          clip-path: inset(0% 0% 0% 0%);
          transform: translateY(0);
          opacity: 1;
        }

        .al-noor-colorful {
          font-family: "Brush Script MT", "Segoe Script", "Lucida Handwriting",
            cursive;
          font-style: italic;
          font-weight: 800;
          letter-spacing: -0.015em;
          -webkit-text-stroke: 1.2px rgba(0, 0, 0, 0.95);
          paint-order: stroke fill;
          background: linear-gradient(
            95deg,
            #800020 0%,
            #ff765d 26%,
            #f7c928 50%,
            #08b9ad 74%,
            #168447 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          paint-order: stroke fill;
          -webkit-text-stroke: 0.9px rgba(14, 15, 18, 0.35);
          filter: drop-shadow(0 6px 16px rgba(14, 15, 18, 0.14));
          animation: textShimmer 7s linear infinite;
        }

        .logo-glow {
          animation: ringPulse 4.5s ease-in-out infinite;
        }

        .sotd-ribbon-stage[data-celebrating="true"] .al-noor-colorful {
          animation:
            victory-pop 0.65s cubic-bezier(0.16, 1, 0.3, 1),
            textShimmer 7s linear infinite;
        }

        .shockwave-ring {
          animation: shockwave-expand 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sig-swoosh {
          stroke-dasharray: 660;
          stroke-dashoffset: 660;
          transition: stroke-dashoffset 1.2s cubic-bezier(0.16, 1, 0.3, 1) 0.25s;
        }

        .sotd-ribbon-stage[data-revealed="true"] .sig-swoosh {
          stroke-dashoffset: 0;
        }

        .ribbon-drift-slow {
          animation: ribbon-float 11s ease-in-out infinite;
          transform-origin: center;
        }

        .ribbon-drift-reverse {
          animation: ribbon-float 13s ease-in-out infinite reverse;
          transform-origin: center;
        }

        @keyframes textShimmer {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: 200% center;
          }
        }

        @keyframes ringPulse {
          0%,
          100% {
            box-shadow: 0 10px 26px rgba(8, 185, 173, 0.25);
          }
          50% {
            box-shadow: 0 14px 34px rgba(247, 201, 40, 0.38);
          }
        }

        @keyframes shockwave-expand {
          0% {
            transform: translate(-50%, -50%) scale(0.4);
            opacity: 0.85;
          }
          100% {
            transform: translate(-50%, -50%) scale(6.5);
            opacity: 0;
          }
        }

        @keyframes victory-pop {
          0% {
            transform: scale(0.94);
          }
          50% {
            transform: scale(1.045);
          }
          100% {
            transform: scale(1);
          }
        }

        @keyframes ribbon-float {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -10px, 0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .reveal-mask,
          .al-noor-colorful,
          .logo-glow,
          .shockwave-ring,
          .sig-swoosh,
          .ribbon-drift-slow,
          .ribbon-drift-reverse {
            animation: none !important;
            transition: none !important;
            clip-path: none !important;
            transform: none !important;
            opacity: 1 !important;
            stroke-dashoffset: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}



