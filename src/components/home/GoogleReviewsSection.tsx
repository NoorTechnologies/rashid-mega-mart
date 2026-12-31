"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import gsap from "gsap";
import { ArrowUpRight, MapPin, Quote, Star } from "lucide-react";

const REVIEW_URL = "https://maps.app.goo.gl/peGoceS36ZfBqKsdA";
const AUTOPLAY_DELAY = 4200;

const reviews = [
  {
    name: "Ankit Tiwari",
    location: "Civil Lines, Rewa",
    timeAgo: "2 weeks ago",
    rating: 5,
    kit: "Family Kit",
    text: "Monthly family kit exact time par mil gayi. Rice, dal aur oil sab fresh aur neatly packed tha.",
    initials: "AT",
  },
  {
    name: "Farhana Siddiqui",
    location: "Padra, Rewa",
    timeAgo: "1 month ago",
    rating: 5,
    kit: "Budget Kit",
    text: "UPI on delivery super convenient hai. Budget kit se ghar ka kaam kaafi aasan ho gaya.",
    initials: "FS",
  },
  {
    name: "Sandeep Mishra",
    location: "University Road, Rewa",
    timeAgo: "3 weeks ago",
    rating: 5,
    kit: "Express Kit",
    text: "Free 5 KM delivery sach mein fast thi aur WhatsApp support bhi turant respond karta hai.",
    initials: "SM",
  },
  {
    name: "Pooja Sahu",
    location: "Nehru Nagar, Rewa",
    timeAgo: "5 days ago",
    rating: 5,
    kit: "Family Kit",
    text: "Quality aur quantity dono mein koi compromise nahi. Ab har mahine yahin se kit lete hain.",
    initials: "PS",
  },
  {
    name: "Rahul Patel",
    location: "Saman, Rewa",
    timeAgo: "1 week ago",
    rating: 5,
    kit: "Essential Kit",
    text: "Grocery kit mein daily use ki zaroori cheezein mil jaati hain. Ordering process bhi simple hai.",
    initials: "RP",
  },
  {
    name: "Neha Singh",
    location: "Ratahara, Rewa",
    timeAgo: "2 weeks ago",
    rating: 5,
    kit: "Family Kit",
    text: "Packing achhi thi aur saara samaan properly arranged tha. Family ke liye kaafi convenient.",
    initials: "NS",
  },
  {
    name: "Amit Gupta",
    location: "Shilpi Plaza, Rewa",
    timeAgo: "3 weeks ago",
    rating: 5,
    kit: "Pantry Kit",
    text: "WhatsApp par order details share karna easy raha. Delivery aur overall experience achha laga.",
    initials: "AG",
  },
  {
    name: "Sana Khan",
    location: "Amahiya, Rewa",
    timeAgo: "1 month ago",
    rating: 5,
    kit: "Monthly Kit",
    text: "Monthly grocery shopping ka time bach gaya. Kit mein ghar ki kaafi regular necessities aa gayi.",
    initials: "SK",
  },
  {
    name: "Vivek Tiwari",
    location: "Chorhata, Rewa",
    timeAgo: "4 days ago",
    rating: 5,
    kit: "Budget Kit",
    text: "Order confirm karne se pehle details clear bata di gayi. Service helpful aur straightforward thi.",
    initials: "VT",
  },
  {
    name: "Ritika Mishra",
    location: "Purkha, Rewa",
    timeAgo: "6 days ago",
    rating: 5,
    kit: "Starter Kit",
    text: "Grocery items neatly packed mile. Budget ke according kit choose karna bhi convenient laga.",
    initials: "RM",
  },
];

const avatarColors = [
  "bg-[#800020] text-[#FAF7EF]",
  "bg-[#168447] text-[#FAF7EF]",
  "bg-[#202124] text-[#F7C928]",
];

function GoogleLogo() {
  return (
    <div
      className="flex items-center justify-center gap-1.5"
      aria-label="Google"
      role="img"
    >
      <svg
        viewBox="0 0 48 48"
        className="size-5 shrink-0 sm:size-6"
        aria-hidden="true"
      >
        <path
          fill="#4285F4"
          d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-1.9 4.6-4.1 6v5h6.6c3.9-3.6 6.1-8.7 6.1-14.7Z"
        />
        <path
          fill="#34A853"
          d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.5H5.8v5.2C9.2 39.5 16 44 24 44Z"
        />
        <path
          fill="#FBBC05"
          d="M12.6 27.7a12 12 0 0 1 0-7.5V15H5.8a20 20 0 0 0 0 17.9l6.8-5.2Z"
        />
        <path
          fill="#EA4335"
          d="M24 11.7c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 5.5 29.5 3.5 24 3.5c-8 0-14.8 4.5-18.2 11.5l6.8 5.2c1.6-4.9 6.1-8.5 11.4-8.5Z"
        />
      </svg>

      <span className="text-[19px] font-medium tracking-[-1px] sm:text-[22px]">
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </span>
    </div>
  );
}

function GoogleStars({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-0.5 text-[#F7C928]"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: rating }, (_, index) => (
        <Star
          key={index}
          size={13}
          fill="currentColor"
          strokeWidth={0}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function GoogleReviewsSection() {
  const [active, setActive] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);

  const running = visible && !hovered;

  const displayedReviews = Array.from(
    { length: visibleCount },
    (_, index) => ({
      review: reviews[(active + index) % reviews.length],
      reviewIndex: (active + index) % reviews.length,
    })
  );

  const show = useCallback((index: number) => {
    setActive((index + reviews.length) % reviews.length);
  }, []);

  const next = useCallback(() => {
    setActive((current) => (current + visibleCount) % reviews.length);
  }, [visibleCount]);

  const previous = useCallback(() => {
    setActive(
      (current) => (current - visibleCount + reviews.length) % reviews.length
    );
  }, [visibleCount]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const tablet = window.matchMedia("(min-width: 640px)");

    const updateCount = () => {
      setVisibleCount(desktop.matches ? 3 : tablet.matches ? 2 : 1);
    };

    updateCount();

    desktop.addEventListener("change", updateCount);
    tablet.addEventListener("change", updateCount);

    return () => {
      desktop.removeEventListener("change", updateCount);
      tablet.removeEventListener("change", updateCount);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );

    observer.observe(root);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;

    const interval = window.setInterval(() => {
      setActive((current) => (current + visibleCount) % reviews.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(interval);
  }, [running, visibleCount]);

  useEffect(() => {
    const cards = cardRefs.current.filter(
      (card): card is HTMLElement => card !== null
    );

    if (!cards.length) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "opacity,transform",
        }
      );
    });

    return () => media.revert();
  }, [active, visibleCount]);

  function swipeStart(event: PointerEvent<HTMLDivElement>) {
    startX.current = event.clientX;
    dragged.current = false;
  }

  function swipeMove(event: PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return;
    if (Math.abs(event.clientX - startX.current) > 10) {
      dragged.current = true;
    }
  }

  function swipeEnd(event: PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return;

    const distance = event.clientX - startX.current;
    startX.current = null;

    if (Math.abs(distance) > 45) {
      if (distance < 0) next();
      else previous();
    }
  }

  function tiltCard(event: PointerEvent<HTMLElement>, index: number) {
    if (event.pointerType !== "mouse") return;
    const card = cardRefs.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: px * 8,
      rotateX: -py * 7,
      y: -3,
      duration: 0.2,
      ease: "power2.out",
      overwrite: "auto",
    });
  }

  function resetTilt(index: number) {
    const card = cardRefs.current[index];
    if (!card) return;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  }

  return (
    <section
      ref={rootRef}
      aria-labelledby="reviews-heading"
      className="relative overflow-x-clip bg-[#FAF7EF] px-3.5 py-6 text-[#202124] sm:px-6 sm:py-9 lg:px-8 lg:py-11"
    >
      <div className="relative mx-auto w-full max-w-xl rounded-2xl border border-[#800020]/25 bg-[#FAF7EF] p-3.5 shadow-[0_6px_0_rgba(128,0,32,0.12)] sm:p-5 lg:max-w-6xl lg:p-6">
        <header className="mb-4 text-center sm:mb-6">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#800020]/20 bg-white px-3 py-1 shadow-[0_2px_0_rgba(128,0,32,0.12)]">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart logo"
                width={24}
                height={24}
                className="size-6 object-contain"
              />
              <span className="text-[10px] font-black uppercase tracking-[0.14em] text-[#800020]">
                Rashid Mega Mart
              </span>
            </span>
            <GoogleLogo />
          </div>

          <h2
            id="reviews-heading"
            className="mt-2.5 font-black leading-[1.12] tracking-[-0.04em] text-[clamp(1.4rem,5.4vw,2.45rem)]"
          >
            Real experiences.
            <span className="text-[#800020]"> Real value.</span>
          </h2>

          <p className="mx-auto mt-1 max-w-md text-[12px] font-bold leading-5 text-[#202124]/85 sm:text-xs">
            Verified buyers from Rewa sharing what they love about Rashid Mega Mart.
          </p>

          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#800020]/20 bg-white px-3 py-0.5 text-[10px] font-bold text-[#202124]">
            <span className="size-1.5 rounded-full bg-[#168447]" />
            Verified Google reviews
          </span>
        </header>

        <div
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setHovered(true);
          }}
          onPointerLeave={() => {
            setHovered(false);
            startX.current = null;
          }}
          onPointerDown={swipeStart}
          onPointerMove={swipeMove}
          onPointerUp={swipeEnd}
          onPointerCancel={() => {
            startX.current = null;
          }}
          className="min-w-0 cursor-grab select-none [perspective:1000px] active:cursor-grabbing"
        >
          <div
            className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
            style={{ touchAction: "pan-y" }}
          >
            {displayedReviews.map(({ review, reviewIndex }) => (
              <article
                key={`${review.name}-${reviewIndex}`}
                ref={(node) => {
                  cardRefs.current[reviewIndex] = node;
                }}
                onPointerMove={(event) => tiltCard(event, reviewIndex)}
                onPointerLeave={() => resetTilt(reviewIndex)}
                onClick={(event) => {
                  if (dragged.current) {
                    event.preventDefault();
                    dragged.current = false;
                  }
                }}
                className="group relative flex min-h-[192px] flex-col overflow-hidden rounded-2xl border border-[#800020]/25 bg-white shadow-[0_5px_0_#800020,0_12px_20px_rgba(32,33,36,0.08)] [transform-style:preserve-3d] hover:border-[#800020] sm:min-h-[208px]"
              >
                <div className="flex items-center justify-between border-b border-[#800020]/15 bg-[#800020] px-3.5 py-1.5 text-[#FAF7EF]">
                  <span className="inline-flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[0.16em]">
                    <Image
                      src="/images/logo.png"
                      alt=""
                      width={16}
                      height={16}
                      className="size-4 rounded-xs bg-[#FAF7EF] p-0.5 object-contain"
                    />
                    Rashid Mega Mart
                  </span>
                  <span
                    className="h-1 w-8 rounded-full bg-[#F7C928]"
                    aria-hidden="true"
                  />
                </div>

                <div className="relative flex flex-1 flex-col p-3.5 sm:p-4">
                  <div className="pointer-events-none absolute right-3 top-2 text-[#800020]/10">
                    <Quote size={28} fill="currentColor" strokeWidth={0} />
                  </div>

                  <div className="relative flex items-center gap-2.5">
                    <div
                      className={`grid size-9 shrink-0 place-items-center rounded-full text-[11px] font-black shadow-[0_2px_0_rgba(0,0,0,0.2)] ${
                        avatarColors[reviewIndex % avatarColors.length]
                      }`}
                      aria-hidden="true"
                    >
                      {review.initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-[13px] font-black text-[#202124]">
                        {review.name}
                      </h3>

                      <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] font-bold text-[#202124]/70">
                        <MapPin size={10} className="shrink-0" />
                        {review.location}
                      </p>
                    </div>

                    <span className="shrink-0 text-[10px] font-bold text-[#202124]/65">
                      {review.timeAgo}
                    </span>
                  </div>

                  <div className="relative mt-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <GoogleStars rating={review.rating} />
                      <span className="text-[10px] font-black text-[#202124]">
                        {review.rating}.0
                      </span>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#800020]/25 bg-[#FAF7EF] px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.08em] text-[#800020]">
                      <Image
                        src="/images/logo.png"
                        alt=""
                        width={12}
                        height={12}
                        className="size-3 object-contain"
                      />
                      {review.kit}
                    </span>
                  </div>

                  <blockquote className="relative mt-2 flex-1 text-[13px] font-bold leading-[1.58] text-[#202124] sm:text-[13.5px]">
                    “{review.text}”
                  </blockquote>

                  <div className="mt-3 flex items-center justify-between border-t border-[#800020]/15 pt-2.5">
                    <span className="text-[9px] font-black uppercase tracking-[0.13em] text-[#800020]">
                      Google Review
                    </span>

                    <span className="text-[10px] font-black text-[#168447]">
                      5.0 Rating
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          className="mt-4 flex items-center justify-center gap-1.5 rounded-xl border border-[#800020]/20 bg-white px-3 py-2 shadow-[0_2px_0_rgba(128,0,32,0.1)]"
          role="group"
          aria-label="Choose a review"
        >
          {reviews.map((review, index) => (
            <button
              key={review.name}
              type="button"
              onClick={() => show(index)}
              aria-label={`Show review ${index + 1} by ${review.name}`}
              aria-current={active === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020] ${
                active === index
                  ? "w-6 bg-[#800020]"
                  : "w-2 bg-[#DADCE0] hover:bg-[#800020]/50"
              }`}
            />
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-[#800020]/25 bg-white shadow-[0_4px_0_rgba(128,0,32,0.15)]">
          <div className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart logo"
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-lg border border-[#800020]/15 bg-[#FAF7EF] p-1 object-contain"
              />
              <div className="min-w-0">
                <p className="text-sm font-black text-[#202124]">
                  Visited Rashid Mega Mart?
                </p>
                <p className="text-[11px] font-bold leading-4 text-[#202124]/70 sm:text-xs">
                  Share your experience with the community.
                </p>
              </div>
            </div>

            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-[#4a0012] bg-gradient-to-b from-[#a30b31] via-[#800020] to-[#5e0017] px-4 text-xs font-black text-white shadow-[0_4px_0_#3f000f,inset_0_1px_0_rgba(255,255,255,0.25)] transition duration-150 hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-[0_1px_0_#3f000f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#800020] sm:text-sm"
            >
              Write a Google review
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}