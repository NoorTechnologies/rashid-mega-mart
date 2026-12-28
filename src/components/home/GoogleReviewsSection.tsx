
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
  "grid size-10 shrink-0 place-items-center rounded-full border border-[#DADCE0] bg-white text-[#3C4043] transition hover:border-[#AEB4BB] hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#4285F4] active:scale-95 sm:size-11";

function GoogleLogo() {
  return (
    <div
      className="flex items-center justify-center gap-2"
      aria-label="Google"
      role="img"
    >
      <svg
        viewBox="0 0 48 48"
        className="size-8 shrink-0 sm:size-9"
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

      <span className="text-[27px] font-medium tracking-[-1.5px] sm:text-[30px]">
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
          size={16}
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
    show(active + 1);
  }, [active, show]);

  const previous = useCallback(() => {
    show(active - 1);
  }, [active, show]);

  // Responsive visible card count.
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

  // Observe section visibility.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );

    observer.observe(root);

    return () => observer.disconnect();
  }, []);

  // Automatically advance by the number of visible cards.
  useEffect(() => {
    if (!running) return;

    const interval = window.setInterval(() => {
      setActive(
        (current) => (current + visibleCount) % reviews.length
      );
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(interval);
  }, [running, visibleCount]);

  // Animate cards with reduced-motion support.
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
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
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
      className="overflow-hidden bg-[#FAF7EF] px-4 py-9 text-[#202124] sm:px-6 sm:py-12 lg:px-8 lg:py-14"
    >
      <div className="mx-auto max-w-6xl">
        <header className="mb-7 text-center sm:mb-9">
          <GoogleLogo />

          <h2
            id="reviews-heading"
            className="mt-3 text-[25px] font-semibold leading-tight tracking-[-0.8px] text-[#202124] sm:text-3xl"
          >
            What people are saying
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#5F6368] sm:text-base">
            Customer experiences from the Rashid Mega Mart community.
          </p>

          {IS_DEMO_DATA && (
            <span className="mt-3 inline-flex items-center rounded-full border border-[#DADCE0] bg-white px-3 py-1 text-[11px] font-medium text-[#5F6368]">
              Sample reviews · Demo content
            </span>
          )}
        </header>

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
          aria-live="off"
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
                className="flex min-h-[220px] flex-col rounded-xl border border-[#DADCE0] bg-white p-4 shadow-[0_1px_3px_rgba(60,64,67,0.10)] transition-shadow duration-200 hover:shadow-[0_3px_12px_rgba(60,64,67,0.12)] sm:min-h-[235px] sm:p-5"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-semibold ${
                      avatarColors[reviewIndex % avatarColors.length]
                    }`}
                    aria-hidden="true"
                  >
                    {review.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-[#202124]">
                      {review.name}
                    </h3>
                    <p className="truncate text-xs text-[#5F6368]">
                      {review.location}
                    </p>
                  </div>

                  <span
                    className="shrink-0 text-xs text-[#70757A]"
                    title={review.timeAgo}
                  >
                    {review.timeAgo}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <GoogleStars rating={review.rating} />
                  <span className="text-xs font-medium text-[#5F6368]">
                    {review.rating}.0
                  </span>
                </div>

                <blockquote className="mt-3 flex-1 text-[14px] leading-[1.65] text-[#3C4043]">
                  “{review.text}”
                </blockquote>

                <div className="mt-4 border-t border-[#F1F3F4] pt-3">
                  <span className="text-[11px] font-medium tracking-wide text-[#80868B]">
                    CUSTOMER EXPERIENCE
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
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
                    ? "w-6 bg-[#4285F4]"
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
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>

            <button
              type="button"
              className={controlClass}
              onClick={previous}
              aria-label="Previous reviews"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              className={controlClass}
              onClick={next}
              aria-label="Next reviews"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-center justify-center gap-3 border-t border-[#E5E1D8] pt-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-sm font-semibold text-[#202124]">
              Visited Rashid Mega Mart?
            </p>
            <p className="mt-1 text-xs text-[#5F6368]">
              Share your experience with the community.
            </p>
          </div>

          <a
            href={REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#DADCE0] bg-white px-5 text-sm font-semibold text-[#1A73E8] transition hover:bg-[#F8F9FA] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#4285F4] active:scale-[0.98]"
          >
            Write a Google review
            <ArrowUpRight size={17} />
          </a>
        </div>

        <p className="mt-5 text-center text-[11px] font-medium tracking-[0.12em] text-[#80868B]">
          RASHID MEGA MART · GHOGHAR, REWA
        </p>
      </div>
    </section>
  );
}
