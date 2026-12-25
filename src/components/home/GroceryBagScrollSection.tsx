"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, Play, Pause } from "lucide-react";

export default function GroceryBagScrollSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -9; // max 9deg tilt
    const rotateY = ((x - centerX) / centerX) * 9;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTilt({ rotateX, rotateY, glareX, glareY });
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  return (
    <section className="relative overflow-hidden bg-[#F4EFE4] px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Content Column */}
        <div className="lg:col-span-5">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#168447]">
            Rashid Mega Mart • Rewa
          </p>

          <h2 className="text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#1A241E] sm:text-5xl lg:text-6xl">
            Your groceries.
            <span className="mt-1 block text-[#168447]">One perfect bag.</span>
          </h2>

          <p className="mt-5 max-w-md text-base leading-relaxed text-[#57534E]">
            13 daily essentials, packed properly and delivered to your door in Rewa. No running around, no compromise on quality.
          </p>

          {/* Tactile 3D Push Button */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link
              href="/kits"
              className="group inline-flex items-center gap-3 rounded-2xl bg-[#168447] px-7 py-4 text-sm font-bold text-white shadow-[0_6px_0_#0E582F,0_16px_30px_rgba(22,132,71,0.3)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#19914E] hover:shadow-[0_8px_0_#0E582F,0_20px_35px_rgba(22,132,71,0.35)] active:translate-y-1 active:shadow-[0_2px_0_#0E582F,0_6px_15px_rgba(22,132,71,0.25)]"
            >
              Explore Grocery Kits
              <ArrowUpRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <div className="leading-tight">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#78716C]">
                Starts from
              </span>
              <span className="text-xl font-extrabold text-[#800020]">₹1,100</span>
            </div>
          </div>
        </div>

        {/* Right True-3D Perspective Stage */}
        <div
          className="lg:col-span-7"
          style={{ perspective: "1200px" }}
        >
          <div
            ref={stageRef}
            onMouseEnter={() => setIsHovering(true)}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative mx-auto max-w-2xl cursor-pointer transition-transform ease-out"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transitionDuration: isHovering ? "80ms" : "500ms",
            }}
          >
            {/* Base 3D Physical Shadow on "Table" */}
            <div
              className="pointer-events-none absolute inset-4 -z-10 rounded-[32px] bg-[#1A241E]/25 blur-2xl transition-all duration-300"
              style={{
                transform: `translateZ(-40px) translateY(${isHovering ? 26 : 18}px)`,
              }}
            />

            {/* Main 3D Thick Card Body */}
            <div
              className="relative overflow-hidden rounded-[28px] border-[6px] border-white bg-[#1A241E] shadow-[0_25px_60px_rgba(26,36,30,0.22)]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <video
                ref={videoRef}
                onTimeUpdate={handleTimeUpdate}
                className="block aspect-[4/5] w-full object-cover md:aspect-[5/4]"
                src="/videos/grocery-bag-filling.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                Your browser does not support HTML video.
              </video>

              {/* Dynamic Specular Light Sheen following mouse */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isHovering ? 0.35 : 0,
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.65) 0%, transparent 55%)`,
                }}
              />

              {/* Dark bottom fade for control legibility */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />

              {/* Controls Row */}
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#1A241E] shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
                </button>

                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/30">
                  <div
                    className="h-full rounded-full bg-[#F7C928] transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 3D Floating Layer: Top-Left Badge (Pops out in Z-space) */}
            <div
              className="pointer-events-none absolute -left-3 top-6 hidden rounded-2xl border border-[#E7E0D0] bg-white px-4 py-2.5 shadow-[0_18px_35px_rgba(0,0,0,0.16)] sm:block md:-left-6"
              style={{
                transform: "translateZ(50px)",
              }}
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#168447]">
                13 Items
              </p>
              <p className="text-sm font-extrabold text-[#1A241E]">
                Complete Kit
              </p>
            </div>

            {/* 3D Floating Layer: Bottom-Right Tag (Pops out in Z-space) */}
            <div
              className="pointer-events-none absolute -right-2 bottom-16 hidden rounded-2xl bg-[#800020] px-4 py-2.5 text-white shadow-[0_18px_35px_rgba(128,0,32,0.35)] sm:block md:-right-5"
              style={{
                transform: "translateZ(65px)",
              }}
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F7C928]">
                Same-Day
              </p>
              <p className="text-sm font-extrabold">Rewa Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}