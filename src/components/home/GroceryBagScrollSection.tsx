
"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, Play, Pause } from "lucide-react";

export default function GroceryBagScrollSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isRewardsFlipped, setIsRewardsFlipped] = useState(false);

  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
  });

  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    setTilt({
      rotateX: ((y - centerY) / centerY) * -9,
      rotateY: ((x - centerX) / centerX) * 9,
      glareX: (x / rect.width) * 100,
      glareY: (y / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setTilt({
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
    });
  };

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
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
    <section className="relative overflow-hidden bg-[#F4EFE4] px-5 py-10 sm:px-7 sm:py-14 md:px-10 md:py-16 lg:py-20">

      {/* TOP: RASHID REWARDS MEMBERSHIP CARD */}
      <div className="relative z-10 mx-auto mb-12 w-full max-w-[440px] sm:mb-16">
        <div className="mb-3 flex items-center justify-between px-1">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#800020]">
              Exclusive membership
            </p>
            <p className="mt-1 text-xs text-[#625D53]">
              Discover your Rashid Rewards privileges
            </p>
          </div>
          <span className="text-[10px] font-bold tracking-wider text-[#168447]">
            RMM CLUB
          </span>
        </div>

        <div style={{ perspective: "1200px" }}>
          <button
            type="button"
            onClick={() => setIsRewardsFlipped((prev) => !prev)}
            aria-label={
              isRewardsFlipped
                ? "Show front of Rashid Rewards card"
                : "Show back of Rashid Rewards card"
            }
            aria-pressed={isRewardsFlipped}
            className="group relative block aspect-[1.586/1] w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-[#800020] focus-visible:ring-offset-4"
          >
            <div
              className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]"
              style={{
                transform: isRewardsFlipped
                  ? "rotateY(180deg)"
                  : "rotateY(0deg)",
              }}
            >
              {/* FRONT FACE */}
              <div
                className="absolute inset-0 overflow-hidden rounded-[18px] border border-white/15 bg-black p-5 text-white shadow-[0_22px_45px_rgba(0,0,0,0.32)] sm:rounded-[22px] sm:p-7"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="pointer-events-none absolute inset-[6px] rounded-[14px] border border-white/10" />

                <div className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-[#800020]/25 blur-[65px]" />
                <div className="pointer-events-none absolute -bottom-24 -left-20 size-56 rounded-full bg-[#168447]/15 blur-[60px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 sm:size-14">
                        <Image
                          src="/images/logo.png"
                          alt="Rashid Mega Mart logo"
                          width={56}
                          height={56}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/60 sm:text-[10px]">
                          RASHID MEGA MART
                        </p>
                        <h3 className="mt-1 text-xl font-black tracking-[0.12em] text-white sm:text-2xl">
                          REWARDS
                        </h3>
                      </div>
                    </div>

                    <span className="rounded-full border border-[#F7C928]/40 px-2.5 py-1 text-[8px] font-bold tracking-[0.16em] text-[#F7C928] sm:text-[9px]">
                      MEMBER
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:text-[9px]">
                        Your membership
                      </p>
                      <p className="mt-1.5 text-sm font-bold tracking-[0.13em] text-white sm:text-base">
                        LOYALTY · OFFERS · REWARDS
                      </p>
                    </div>

                    <div className="flex shrink-0 gap-1">
                      <span className="h-1.5 w-7 rounded-full bg-[#800020]" />
                      <span className="h-1.5 w-7 rounded-full bg-[#F7C928]" />
                      <span className="h-1.5 w-7 rounded-full bg-[#168447]" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <span className="text-[9px] font-medium tracking-[0.16em] text-white/45">
                      RASHID MEGA MART · REWA
                    </span>
                    <span className="text-[9px] font-bold tracking-wider text-[#F7C928]">
                      TAP TO FLIP ↗
                    </span>
                  </div>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className="absolute inset-0 overflow-hidden rounded-[18px] border border-white/15 bg-black p-5 text-white shadow-[0_22px_45px_rgba(0,0,0,0.32)] sm:rounded-[22px] sm:p-7"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <div className="pointer-events-none absolute inset-[6px] rounded-[14px] border border-white/10" />
                <div className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-[#800020]/20 blur-[65px]" />

                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#F7C928]">
                      RASHID REWARDS
                    </p>
                    <span className="text-[9px] font-semibold tracking-widest text-white/40">
                      MEMBER ACCESS
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-black tracking-tight sm:text-2xl">
                      Your rewards.
                      <span className="block text-[#F7C928]">
                        Your privileges.
                      </span>
                    </h3>

                    <p className="mt-2 max-w-[290px] text-[10px] leading-relaxed text-white/60 sm:text-xs">
                      Use your Customer Number and owner-issued PIN to
                      access exclusive offers and membership benefits.
                    </p>
                  </div>

                  <div className="flex items-end justify-between gap-3 border-t border-white/10 pt-3">
                    <div>
                      <p className="text-[8px] uppercase tracking-[0.17em] text-white/40">
                        Access details
                      </p>
                      <p className="mt-1 text-[10px] font-bold tracking-wider text-white">
                        CUSTOMER NO. + PIN
                      </p>
                    </div>

                    <span className="text-[9px] font-bold tracking-wider text-[#F7C928]">
                      TAP TO RETURN ↗
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 px-1">
          <p className="text-[11px] font-semibold text-[#625D53]">
            Your membership. Your privileges.
          </p>

          <Link
            href="/offers"
            className="shrink-0 text-[11px] font-extrabold tracking-wider text-[#800020] transition-colors hover:text-[#168447]"
          >
            EXPLORE OFFERS ↗
          </Link>
        </div>
      </div>

      {/* MAIN GROCERY CONTENT */}
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-16">

        {/* LEFT CONTENT */}
        <div className="relative z-10 lg:col-span-5">
          <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#168447]">
            <span className="size-2 rounded-full bg-[#168447]" />
            Rashid Mega Mart · Rewa
          </p>

          <h2 className="text-4xl font-extrabold leading-[1.06] tracking-[-0.04em] text-[#1A241E] sm:text-5xl lg:text-6xl">
            Your groceries.
            <span className="mt-1 block text-[#168447]">
              One perfect bag.
            </span>
          </h2>

          <p className="mt-5 max-w-md text-base leading-relaxed text-[#57534E]">
            13 daily essentials, packed properly and delivered to your door
            in Rewa. No running around, no compromise on quality.
          </p>

          {/* PRIMARY ACTION */}
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/kits"
              className="group inline-flex min-h-12 items-center gap-3 rounded-2xl bg-[#168447] px-6 py-3.5 text-sm font-bold text-white shadow-[0_5px_0_#0E582F,0_14px_25px_rgba(22,132,71,0.22)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#19914E] hover:shadow-[0_7px_0_#0E582F,0_18px_30px_rgba(22,132,71,0.28)] active:translate-y-1 active:shadow-[0_2px_0_#0E582F,0_5px_12px_rgba(22,132,71,0.2)]"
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
              <span className="text-xl font-extrabold text-[#800020]">
                ₹1,100
              </span>
            </div>
          </div>

          {/* DELIVERY NOTE */}
          <div className="mt-5 flex items-center gap-2 text-xs font-medium text-[#78716C]">
            <span className="size-1.5 rounded-full bg-[#168447]" />
            Free delivery up to 5 KM
          </div>
        </div>

        {/* RIGHT 3D VIDEO STAGE */}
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
            {/* Physical shadow */}
            <div
              className="pointer-events-none absolute inset-4 -z-10 rounded-[32px] bg-[#1A241E]/25 blur-2xl transition-all duration-300"
              style={{
                transform: `translateZ(-40px) translateY(${isHovering ? 26 : 18}px)`,
              }}
            />

            {/* Main video card */}
            <div
              className="relative overflow-hidden rounded-[24px] border-[5px] border-white bg-[#1A241E] shadow-[0_25px_60px_rgba(26,36,30,0.22)] sm:rounded-[28px] sm:border-[6px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <video
                ref={videoRef}
                onTimeUpdate={handleTimeUpdate}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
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

              {/* Dynamic light sheen */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: isHovering ? 0.35 : 0,
                  background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.65) 0%, transparent 55%)`,
                }}
              />

              {/* Bottom fade */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />

              {/* Video controls */}
              <div className="absolute inset-x-4 bottom-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-[#1A241E] shadow-lg transition-transform hover:scale-105 active:scale-95"
                >
                  {isPlaying ? (
                    <Pause size={15} />
                  ) : (
                    <Play size={15} className="ml-0.5" />
                  )}
                </button>

                <div
                  className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/30"
                  role="progressbar"
                  aria-label="Video progress"
                  aria-valuenow={Math.round(progress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-[#F7C928] transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Floating top badge */}
            <div
              className="pointer-events-none absolute -left-3 top-6 hidden rounded-2xl border border-[#E7E0D0] bg-white px-4 py-2.5 shadow-[0_18px_35px_rgba(0,0,0,0.16)] sm:block md:-left-6"
              style={{ transform: "translateZ(50px)" }}
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#168447]">
                13 Items
              </p>
              <p className="text-sm font-extrabold text-[#1A241E]">
                Complete Kit
              </p>
            </div>

            {/* Floating delivery badge */}
            <div
              className="pointer-events-none absolute -right-2 bottom-16 hidden rounded-2xl bg-[#800020] px-4 py-2.5 text-white shadow-[0_18px_35px_rgba(128,0,32,0.35)] sm:block md:-right-5"
              style={{ transform: "translateZ(65px)" }}
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F7C928]">
                Same-Day
              </p>
              <p className="text-sm font-extrabold">
                Rewa Delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
