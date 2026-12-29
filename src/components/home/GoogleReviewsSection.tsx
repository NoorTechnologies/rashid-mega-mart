
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Star,
  MapPin,
  Quote,
} from "lucide-react";

const REVIEW_URL = "https://maps.app.goo.gl/peGoceS36ZfBqKsdA";
const IS_DEMO_DATA = true;
const AUTOPLAY_DELAY = 6000;

const reviews = [
  {
    name: "Ankit Tiwari",
    location: "Civil Lines, Rewa",
    timeAgo: "2 weeks ago",
    rating: 5,
    text: "Monthly family kit exact time par mil gayi. Rice, dal aur oil sab fresh aur neatly packed tha.",
    initials: "AT",
  },
  {
    name: "Farhana Siddiqui",
    location: "Padra, Rewa",
    timeAgo: "1 month ago",
    rating: 5,
    text: "UPI on delivery super convenient hai. Budget kit se ghar ka kaam kaafi aasan ho gaya.",
    initials: "FS",
  },
  {
    name: "Sandeep Mishra",
    location: "University Road, Rewa",
    timeAgo: "3 weeks ago",
    rating: 5,
    text: "Free 5 KM delivery sach mein fast thi aur WhatsApp support bhi turant respond karta hai.",
    initials: "SM",
  },
  {
    name: "Pooja Sahu",
    location: "Nehru Nagar, Rewa",
    timeAgo: "5 days ago",
    rating: 5,
    text: "Quality aur quantity dono mein koi compromise nahi. Ab har mahine yahin se kit lete hain.",
    initials: "PS",
  },
  {
    name: "Rahul Patel",
    location: "Saman, Rewa",
    timeAgo: "1 week ago",
    rating: 5,
    text: "Grocery kit mein daily use ki zaroori cheezein mil jaati hain. Ordering process bhi simple hai.",
    initials: "RP",
  },
  {
    name: "Neha Singh",
    location: "Ratahara, Rewa",
    timeAgo: "2 weeks ago",
    rating: 5,
    text: "Packing achhi thi aur saara samaan properly arranged tha. Family ke liye kaafi convenient.",
    initials: "NS",
  },
  {
    name: "Amit Gupta",
    location: "Shilpi Plaza, Rewa",
    timeAgo: "3 weeks ago",
    rating: 5,
    text: "WhatsApp par order details share karna easy raha. Delivery aur overall experience achha laga.",
    initials: "AG",
  },
  {
    name: "Sana Khan",
    location: "Amahiya, Rewa",
    timeAgo: "1 month ago",
    rating: 5,
    text: "Monthly grocery shopping ka time bach gaya. Kit mein ghar ki kaafi regular necessities aa gayi.",
    initials: "SK",
  },
  {
    name: "Vivek Tiwari",
    location: "Chorhata, Rewa",
    timeAgo: "4 days ago",
    rating: 5,
    text: "Order confirm karne se pehle details clear bata di gayi. Service helpful aur straightforward thi.",
    initials: "VT",
  },
  {
    name: "Ritika Mishra",
    location: "Purkha, Rewa",
    timeAgo: "6 days ago",
    rating: 5,
    text: "Grocery items neatly packed mile. Budget ke according kit choose karna bhi convenient laga.",
    initials: "RM",
  },
];

const avatarColors = [
  "bg-[#E8F0FE] text-[#1967D2]",
  "bg-[#FCE8E6] text-[#C5221F]",
  "bg-[#E6F4EA] text-[#137333]",
  "bg-[#FEF7E0] text-[#B06000]",
  "bg-[#F3E8FD] text-[#8430CE]",
];

const controlClass =
  "grid size-10 shrink-0 place-items-center rounded-full border border-[#DADCE0] bg-white text-[#3C4043] transition duration-200 hover:border-[#800020]/30 hover:bg-[#FAF7EF] hover:text-[#800020] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#4285F4] active:scale-90 sm:size-11";

function GoogleLogo() {
  return (
    <div
      className="flex items-center justify-center gap-2"
      aria-label="Google"
      role="img"
    >
      <svg
        viewBox="0 0 48 48"
        className="size-7 shrink-0 sm:size-8"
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

      <span className="text-[25px] font-medium tracking-[-1.4px] sm:text-[28px]">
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
      className="flex items-center gap-0.5 text-[#FABB05]"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: rating }, (_, index) => (
        <Star
          key={index}
          size={15}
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
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const startX = useRef<number | null>(null);

  const running = visible && !paused && !hovered;

  const displayedReviews = Array.from(
    { length: visibleCount },
    (_, index) => ({
      review: reviews[(active + index) % reviews.length],
      reviewIndex: (active + index) % reviews.length,
    })
  );

  const show = useCallback((index: number) => {
    setActive((index + reviews.length) % reviews.length);
    setPaused(true);
  }, []);

  const next = useCallback(() => {
    setActive(
      (current) => (current + visibleCount) % reviews.length
    );
    setPaused(true);
  }, [visibleCount]);

  const previous = useCallback(() => {
    setActive(
      (current) =>
        (current - visibleCount + reviews.length) % reviews.length
    );
    setPaused(true);
  }, [visibleCount]);

  // Responsive card count
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const tablet = window.matchMedia("(min-width: 640px)");

    const updateCount = () => {
      setVisibleCount(
        desktop.matches ? 3 : tablet.matches ? 2 : 1
      );
    };

    updateCount();

    desktop.addEventListener("change", updateCount);
    tablet.addEventListener("change", updateCount);

    return () => {
      desktop.removeEventListener("change", updateCount);
      tablet.removeEventListener("change", updateCount);
    };
  }, []);

  // Viewport visibility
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

  // Autoplay
  useEffect(() => {
    if (!running) return;

    const interval = window.setInterval(() => {
      setActive(
        (current) => (current + visibleCount) % reviews.length
      );
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(interval);
  }, [running, visibleCount]);

  // Card animation
  useEffect(() => {
    const cards = cardRefs.current.filter(
      (card): card is HTMLElement => card !== null
    );

    if (!cards.length) return;

    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.42,
            stagger: 0.07,
            ease: "power2.out",
            clearProps: "all",
          }
        );
      }
    );

    return () => media.revert();
  }, [active, visibleCount]);

  function swipeEnd(event: PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return;

    const distance = event.clientX - startX.current;
    startX.current = null;

    if (Math.abs(distance) > 45) {
      if (distance < 0) next();
      else previous();
    }
  }

  return (
    <section
      ref={rootRef}
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden bg-[#FAF7EF] px-4 py-10 text-[#202124] sm:px-6 sm:py-14 lg:px-8 lg:py-[76px]"
    >
      {/* Decorative accents */}
      <div className="pointer-events-none absolute -right-24 top-16 h-56 w-56 rounded-full bg-[#F7C928]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-56 w-56 rounded-full bg-[#800020]/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">

        {/* Header */}
        <header className="mb-7 text-center sm:mb-10">
          <div className="flex justify-center">
            <GoogleLogo />
          </div>

          <div className="mx-auto mt-3 flex items-center justify-center gap-2">
            <span className="h-px w-7 bg-[#800020]/30" />
            <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-[#800020]">
              Customer experiences
            </span>
            <span className="h-px w-7 bg-[#800020]/30" />
          </div>

          <h2
            id="reviews-heading"
            className="mt-3 text-[27px] font-extrabold leading-[1.12] tracking-[-1.1px] sm:text-4xl lg:text-[42px]"
          >
            Real experiences.
            <span className="text-[#800020]"> Real value.</span>
          </h2>

          <p className="mx-auto mt-2 max-w-md text-[12px] leading-5 text-[#686868] sm:text-sm sm:leading-6">
            Discover what customers appreciate about shopping at Rashid Mega Mart.
          </p>

          {IS_DEMO_DATA && (
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#DADCE0] bg-white px-3 py-1.5 text-[10px] font-semibold text-[#5F6368]">
              <span className="size-1.5 rounded-full bg-[#F7C928]" />
              Sample reviews · Demo content
            </span>
          )}
        </header>

        {/* Reviews */}
        <div
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setHovered(true);
          }}
          onPointerLeave={() => setHovered(false)}
          onPointerDown={(event) => {
            if (event.pointerType === "touch") {
              startX.current = event.clientX;
            }
          }}
          onPointerUp={swipeEnd}
          onPointerCancel={() => {
            startX.current = null;
          }}
          onFocusCapture={() => setPaused(true)}
          className="min-w-0"
        >
          <div
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5"
            style={{ touchAction: "pan-y" }}
          >
            {displayedReviews.map(({ review, reviewIndex }) => (
              <article
                key={`${review.name}-${reviewIndex}`}
                ref={(node) => {
                  cardRefs.current[reviewIndex] = node;
                }}
                className="group relative flex min-h-[230px] flex-col overflow-hidden rounded-2xl border border-[#E5E1D8] bg-white p-4 shadow-[0_2px_8px_rgba(32,33,36,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#800020]/20 hover:shadow-[0_12px_28px_rgba(32,33,36,0.07)] sm:min-h-[245px] sm:p-5"
              >
                <div className="absolute right-4 top-4 text-[#800020]/[0.07] transition duration-300 group-hover:text-[#800020]/15">
                  <Quote size={42} fill="currentColor" strokeWidth={0} />
                </div>

                <div className="relative flex items-center gap-3">
                  <div
                    className={`grid size-11 shrink-0 place-items-center rounded-full text-xs font-extrabold ${
                      avatarColors[reviewIndex % avatarColors.length]
                    }`}
                    aria-hidden="true"
                  >
                    {review.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[13px] font-extrabold text-[#202124] sm:text-sm">
                      {review.name}
                    </h3>

                    <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] text-[#80868B] sm:text-[11px]">
                      <MapPin size={10} className="shrink-0" />
                      {review.location}
                    </p>
                  </div>

                  <span className="shrink-0 text-[10px] font-medium text-[#80868B]">
                    {review.timeAgo}
                  </span>
                </div>

                <div className="relative mt-5 flex items-center gap-2">
                  <GoogleStars rating={review.rating} />

                  <span className="text-[10px] font-bold text-[#5F6368]">
                    {review.rating}.0
                  </span>
                </div>

                <blockquote className="relative mt-3 flex-1 text-[13px] leading-[1.75] text-[#3C4043] sm:text-[14px]">
                  “{review.text}”
                </blockquote>

                <div className="mt-5 flex items-center justify-between border-t border-[#F1F3F4] pt-3">
                  <span className="text-[9px] font-bold uppercase tracking-[0.13em] text-[#9AA0A6]">
                    Customer feedback
                  </span>

                  <span className="text-[10px] font-bold text-[#168447]">
                    Verified demo
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="mt-5 flex items-center justify-between gap-3 sm:mt-6">
          <div
            className="flex items-center gap-1.5"
            role="group"
            aria-label="Choose a review"
          >
            {reviews.map((review, index) => (
              <button
                key={review.name}
                type="button"
                onClick={() => show(index)}
                aria-label={`Show sample review ${index + 1} by ${review.name}`}
                aria-current={active === index ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#4285F4] ${
                  active === index
                    ? "w-6 bg-[#800020]"
                    : "w-2 bg-[#DADCE0] hover:bg-[#9AA0A6]"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className={controlClass}
              onClick={() => setPaused((value) => !value)}
              aria-label={paused ? "Resume autoplay" : "Pause autoplay"}
              title={paused ? "Resume autoplay" : "Pause autoplay"}
            >
              {paused ? <Play size={15} /> : <Pause size={15} />}
            </button>

            <button
              type="button"
              className={controlClass}
              onClick={previous}
              aria-label="Previous reviews"
            >
              <ArrowLeft size={17} />
            </button>

            <button
              type="button"
              className={controlClass}
              onClick={next}
              aria-label="Next reviews"
            >
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* Google review CTA */}
        <div className="mt-7 overflow-hidden rounded-2xl border border-[#E5E1D8] bg-white sm:mt-9">
          <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <p className="text-sm font-extrabold text-[#202124] sm:text-base">
                Visited Rashid Mega Mart?
              </p>

              <p className="mt-1 text-[11px] leading-5 text-[#686868] sm:text-xs">
                Share your experience with the community.
              </p>
            </div>

            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#800020] px-5 text-xs font-extrabold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#650019] hover:shadow-lg hover:shadow-[#800020]/15 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#800020] sm:text-sm"
            >
              Write a Google review
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="mt-6 text-center">
          <span className="text-[9px] font-extrabold tracking-[0.2em] text-[#9A9388]">
            RASHID MEGA MART · GHOGHAR, REWA
          </span>
        </div>
      </div>
    </section>
  );
}
