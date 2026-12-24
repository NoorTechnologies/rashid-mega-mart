"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { usePathname } from "next/navigation";

export const LOADER_COMPLETE_EVENT = "rmm:loader-complete";

const LOADER_SESSION_KEY = "rmm-loader-completed-v1";

function markLoaderComplete() {
  sessionStorage.setItem(LOADER_SESSION_KEY, "true");
  document.documentElement.dataset.loaderReady = "true";
  window.dispatchEvent(new CustomEvent(LOADER_COMPLETE_EVENT));
}

export default function Loader() {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const innerRingRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const taglineRef = useRef<HTMLSpanElement>(null);
  const progressWrapRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const leftCurtainRef = useRef<HTMLDivElement>(null);
  const rightCurtainRef = useRef<HTMLDivElement>(null);
  const seamGlowRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    const center = centerRef.current;
    const progress = progressRef.current;
    const counterEl = counterRef.current;
    const leftCurtain = leftCurtainRef.current;
    const rightCurtain = rightCurtainRef.current;
    const seamGlow = seamGlowRef.current;

    if (
      !overlay ||
      !center ||
      !progress ||
      !counterEl ||
      !leftCurtain ||
      !rightCurtain ||
      !seamGlow
    ) {
      return;
    }

    // Skip the cinematic loader after its first completed run in this tab session.
    if (sessionStorage.getItem(LOADER_SESSION_KEY) === "true") {
      gsap.set(overlay, {
        autoAlpha: 0,
        visibility: "hidden",
        pointerEvents: "none",
      });
      document.documentElement.dataset.loaderReady = "true";
      window.dispatchEvent(new CustomEvent(LOADER_COMPLETE_EVENT));
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      gsap.set(overlay, {
        autoAlpha: 0,
        pointerEvents: "none",
        visibility: "hidden",
      });
      markLoaderComplete();
      return;
    }

    const isMobile = window.matchMedia("(max-width: 639px)").matches;
    const lowCores =
      typeof navigator !== "undefined" &&
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;

    let pageReady = document.readyState === "complete";
    let introComplete = false;
    let exitStarted = false;

    const progressState = { value: 0 };
    const setProgressVisual = (val: number) => {
      const clamped = Math.max(0, Math.min(100, val));
      const rounded = Math.round(clamped);
      counterEl.textContent = `${String(rounded).padStart(2, "0")}%`;
      gsap.set(progress, { scaleX: clamped / 100, force3D: true });
    };

    // eslint-disable-next-line prefer-const
    let context: gsap.Context;
    let progressTween: gsap.core.Tween | undefined;
    let exitTimeline: gsap.core.Timeline | undefined;
    const ambientTweens: gsap.core.Tween[] = [];

    const finishLoader = () => {
      if (!pageReady || !introComplete || exitStarted || !context) return;

      exitStarted = true;
      progressTween?.kill();

      context.add("playCurtainExit", () => {
        const curtainCloseDuration = isMobile ? 0.78 : 0.92;
        const curtainOpenDuration = isMobile ? 1.08 : 1.3;

        exitTimeline = gsap.timeline({
          defaults: { force3D: true },
          onComplete: () => {
            gsap.set(overlay, {
              autoAlpha: 0,
              visibility: "hidden",
              pointerEvents: "none",
            });
            markLoaderComplete();
          },
        });

        exitTimeline
          // 1. Smoothly finish progress from current value to 100%
          .to(progressState, {
            value: 100,
            duration: 0.36,
            ease: "power2.out",
            onUpdate: () => setProgressVisual(progressState.value),
          })

          // 2. Cleanly disperse header, footer & center branding
          .to(
            headerRef.current,
            { y: -14, autoAlpha: 0, duration: 0.38, ease: "power2.in" },
            "-=0.12"
          )
          .to(
            footerRef.current,
            { y: 14, autoAlpha: 0, duration: 0.38, ease: "power2.in" },
            "<"
          )
          .to(
            center,
            {
              y: isMobile ? -20 : -30,
              scale: isMobile ? 0.96 : 0.94,
              autoAlpha: 0,
              duration: 0.45,
              ease: "power3.inOut",
            },
            "<"
          )

          // 3. Bring both velvet curtains smoothly together
          .set([leftCurtain, rightCurtain], { autoAlpha: 1 })
          .fromTo(
            leftCurtain,
            {
              xPercent: -102,
              scaleX: isMobile ? 1.02 : 1.06,
              transformOrigin: "left center",
            },
            {
              xPercent: 0,
              scaleX: 1,
              duration: curtainCloseDuration,
              ease: "expo.inOut",
            },
            "-=0.22"
          )
          .fromTo(
            rightCurtain,
            {
              xPercent: 102,
              scaleX: isMobile ? 1.02 : 1.06,
              transformOrigin: "right center",
            },
            {
              xPercent: 0,
              scaleX: 1,
              duration: curtainCloseDuration,
              ease: "expo.inOut",
            },
            "<"
          )

          // 4. Golden seam light pulse where curtains meet
          .fromTo(
            seamGlow,
            { autoAlpha: 0, scaleY: 0.25 },
            { autoAlpha: 1, scaleY: 1, duration: 0.28, ease: "power2.out" },
            "-=0.12"
          )
          .to(seamGlow, {
            autoAlpha: 0,
            duration: 0.24,
            ease: "power2.in",
          })

          // 5. Drop cream background once fully closed
          .set(overlay, { backgroundColor: "transparent" })

          // 6. Grand parting reveal
          .to(leftCurtain, {
            xPercent: -105,
            scaleX: isMobile ? 0.99 : 0.96,
            duration: curtainOpenDuration,
            ease: "power4.inOut",
          })
          .to(
            rightCurtain,
            {
              xPercent: 105,
              scaleX: isMobile ? 0.99 : 0.96,
              duration: curtainOpenDuration,
              ease: "power4.inOut",
            },
            "<"
          );
      });

      context.playCurtainExit();
    };

    const handleLoad = () => {
      pageReady = true;
      if (!exitStarted && progressTween) {
        progressTween.kill();
        progressTween = gsap.to(progressState, {
          value: 98,
          duration: 0.45,
          ease: "power2.out",
          onUpdate: () => setProgressVisual(progressState.value),
          onComplete: finishLoader,
        });
      } else {
        finishLoader();
      }
    };

    if (!pageReady) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    context = gsap.context(() => {
      gsap.set(overlay, {
        autoAlpha: 1,
        visibility: "visible",
        pointerEvents: "auto",
        backgroundColor: "#FAF7EF",
      });

      gsap.set([leftCurtain, rightCurtain, seamGlow], { autoAlpha: 0 });
      setProgressVisual(0);

      // Continuous, non-stalling progress glide up to 92% (or 98% if already loaded)
      const targetBeforeExit = pageReady ? 98 : 92;
      progressTween = gsap.to(progressState, {
        value: targetBeforeExit,
        duration: pageReady ? 1.15 : 3.2,
        ease: "power1.out",
        onUpdate: () => setProgressVisual(progressState.value),
      });

      // Ambient breathing aura (lighter on low-core mobile devices)
      if (auraRef.current && !lowCores) {
        ambientTweens.push(
          gsap.to(auraRef.current, {
            scale: 1.14,
            opacity: 0.92,
            duration: 3.6,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            force3D: true,
          })
        );
      }

      // Outer & inner counter-rotating orbital rings
      if (ringRef.current) {
        ambientTweens.push(
          gsap.to(ringRef.current, {
            rotation: 360,
            duration: isMobile ? 34 : 28,
            repeat: -1,
            ease: "none",
            force3D: true,
          })
        );
      }

      if (innerRingRef.current && !lowCores) {
        ambientTweens.push(
          gsap.to(innerRingRef.current, {
            rotation: -360,
            duration: 22,
            repeat: -1,
            ease: "none",
            force3D: true,
          })
        );
      }

      // Cinematic editorial intro
      const intro = gsap.timeline({
        defaults: { ease: "power4.out", force3D: true },
        onComplete: () => {
          introComplete = true;
          finishLoader();
        },
      });

      if (headerRef.current) {
        intro.fromTo(
          headerRef.current,
          { autoAlpha: 0, y: -12 },
          { autoAlpha: 1, y: 0, duration: 0.75 },
          0
        );
      }

      if (logoRef.current) {
        intro.fromTo(
          logoRef.current,
          { autoAlpha: 0, scale: isMobile ? 1.1 : 1.16, y: 20 },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            duration: 1.1,
            ease: "expo.out",
          },
          0.08
        );
      }

      if (titleRef.current) {
        intro.fromTo(
          titleRef.current,
          { yPercent: 112, skewY: isMobile ? 1.5 : 3 },
          {
            yPercent: 0,
            skewY: 0,
            duration: 0.9,
            ease: "expo.out",
            clearProps: "transform",
          },
          0.3
        );
      }

      if (taglineRef.current) {
        intro.fromTo(
          taglineRef.current,
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 0.78,
            ease: "power4.out",
            clearProps: "transform",
          },
          0.44
        );
      }

      if (progressWrapRef.current) {
        intro.fromTo(
          progressWrapRef.current,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.65 },
          0.56
        );
      }

      if (footerRef.current) {
        intro.fromTo(
          footerRef.current,
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.68 },
          0.56
        );
      }
    }, overlay);

    return () => {
      window.removeEventListener("load", handleLoad);
      progressTween?.kill();
      exitTimeline?.kill();
      ambientTweens.forEach((tween) => tween.kill());
      context.revert();
    };
  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading Rashid Mega Mart"
      className="fixed inset-0 z-[9999] flex h-dvh w-screen touch-none overscroll-none flex-col justify-between overflow-hidden bg-[#FAF7EF] text-[#202124] will-change-[opacity]"
    >
      {/* Subtle luxury editorial grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Ambient golden light */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(247,201,40,0.32),rgba(128,0,32,0.13)_48%,transparent_72%)] blur-2xl will-change-transform sm:size-[540px] sm:blur-3xl"
      />

      {/* Header */}
      <header
        ref={headerRef}
        className="relative z-10 flex items-center justify-between px-5 pt-[max(1.125rem,env(safe-area-inset-top))] pb-3 sm:px-10 sm:py-7 lg:px-16"
      >
        <span className="text-[8.5px] font-bold tracking-[2px] text-[#800020] sm:text-[10px] sm:tracking-[2.8px]">
          EVERYDAY ESSENTIALS
        </span>

        <span className="rounded-full border border-[#800020]/20 bg-[#FAF7EF]/80 px-3 py-1 text-[8.5px] font-bold tracking-[1.6px] text-[#800020] sm:px-3.5 sm:py-1.5 sm:text-[9px] sm:tracking-[2px]">
          REWA, MP
        </span>
      </header>

      {/* Main logo stage */}
      <main className="relative z-10 flex flex-1 items-center justify-center px-5 py-4 sm:py-8">
        <div
          ref={centerRef}
          className="flex w-full max-w-md flex-col items-center text-center will-change-transform"
        >
          <div className="relative mb-7 flex items-center justify-center sm:mb-9">
            {/* Outer dashed orbital ring */}
            <div
              ref={ringRef}
              className="absolute size-40 rounded-full border border-dashed border-[#800020]/28 shadow-[0_0_28px_rgba(247,201,40,0.14)] will-change-transform sm:size-60"
            />

            {/* Inner subtle counter-rotating ring */}
            <div
              ref={innerRingRef}
              className="absolute size-36 rounded-full border border-[#F7C928]/55 will-change-transform sm:size-52"
            />

            <div
              ref={logoRef}
              className="relative flex size-28 items-center justify-center rounded-full bg-white/95 p-3.5 shadow-[0_18px_45px_rgba(128,0,32,0.14)] ring-1 ring-[#F7C928]/80 will-change-transform sm:size-40 sm:p-5"
            >
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart"
                width={140}
                height={140}
                priority
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          <h1 className="overflow-hidden text-[1.75rem] leading-[1.08] font-extrabold tracking-[-0.04em] text-[#800020] sm:text-5xl">
            <span ref={titleRef} className="block will-change-transform">
              Rashid Mega Mart
            </span>
          </h1>

          <p className="mt-2.5 overflow-hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-[#686868] sm:mt-3 sm:text-sm sm:tracking-[0.24em]">
            <span ref={taglineRef} className="block will-change-transform">
              Everyday essentials. Made simpler.
            </span>
          </p>

          {/* Luxury Progress + Real Counter */}
          <div
            ref={progressWrapRef}
            className="mt-8 flex w-full max-w-[15.5rem] items-center gap-3 sm:mt-11 sm:max-w-[18rem] sm:gap-3.5"
          >
            <div className="h-[2.5px] flex-1 overflow-hidden rounded-full bg-[#E6DFD0]">
              <div
                ref={progressRef}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#F7C928] via-[#A32642] to-[#800020] will-change-transform"
              />
            </div>

            <span
              ref={counterRef}
              className="w-9 shrink-0 text-right font-mono text-[10px] font-bold tracking-[1px] text-[#800020] tabular-nums"
            >
              00%
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="relative z-10 flex items-center justify-between border-t border-[#800020]/10 px-5 pt-3.5 pb-[max(1.125rem,env(safe-area-inset-bottom))] sm:px-10 sm:py-5 lg:px-16"
      >
        <span className="text-[8.5px] font-semibold tracking-[1.8px] text-[#686868] sm:text-[9px] sm:tracking-[2.4px]">
          FRESHNESS FOR EVERYDAY
        </span>

        <span className="text-[8.5px] font-bold tracking-[1.8px] text-[#800020] sm:text-[9px] sm:tracking-[2.4px]">
          EST. REWA
        </span>
      </footer>

      {/* CENTER GOLDEN SEAM GLOW */}
      <div
        ref={seamGlowRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute inset-y-0 left-1/2 z-40 w-[2.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#F7C928] to-transparent shadow-[0_0_24px_4px_rgba(247,201,40,0.75)] will-change-transform"
      />

      {/* LEFT VELVET CURTAIN */}
      <div
        ref={leftCurtainRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute inset-y-0 left-0 z-30 w-[52%] overflow-hidden bg-[repeating-linear-gradient(90deg,#2F0010_0%,#800020_8%,#4E0017_16%,#A32642_23%,#530017_31%,#800020_42%,#340012_50%)] shadow-[inset_-20px_0_40px_rgba(15,0,6,0.6)] will-change-transform sm:w-[51.5%] sm:shadow-[inset_-28px_0_55px_rgba(15,0,6,0.65)]"
      >
        <div className="absolute inset-y-0 right-0 w-[2.5px] bg-gradient-to-b from-[#F7C928]/15 via-[#F7C928] to-[#F7C928]/15 shadow-[0_0_20px_rgba(247,201,40,0.55)]" />
        <div className="absolute inset-y-0 right-4 w-px bg-white/10 sm:right-5" />
        <div className="absolute inset-y-0 right-10 w-5 bg-gradient-to-l from-black/30 to-transparent sm:right-12 sm:w-6" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/30 to-transparent sm:h-20" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent sm:h-20" />
      </div>

      {/* RIGHT VELVET CURTAIN */}
      <div
        ref={rightCurtainRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute inset-y-0 right-0 z-30 w-[52%] overflow-hidden bg-[repeating-linear-gradient(90deg,#2F0010_0%,#800020_8%,#4E0017_16%,#A32642_23%,#530017_31%,#800020_42%,#340012_50%)] shadow-[inset_20px_0_40px_rgba(15,0,6,0.6)] will-change-transform sm:w-[51.5%] sm:shadow-[inset_28px_0_55px_rgba(15,0,6,0.65)]"
      >
        <div className="absolute inset-y-0 left-0 w-[2.5px] bg-gradient-to-b from-[#F7C928]/15 via-[#F7C928] to-[#F7C928]/15 shadow-[0_0_20px_rgba(247,201,40,0.55)]" />
        <div className="absolute inset-y-0 left-4 w-px bg-white/10 sm:left-5" />
        <div className="absolute inset-y-0 left-10 w-5 bg-gradient-to-r from-black/30 to-transparent sm:left-12 sm:w-6" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/30 to-transparent sm:h-20" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent sm:h-20" />
      </div>
    </div>
  );
}


