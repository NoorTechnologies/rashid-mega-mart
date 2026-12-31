"use client";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Truck } from "lucide-react";

export default function BookingPromoSection() {
  return (
    <section className="px-4 py-7 sm:px-6 sm:py-12">
      <Link
        href="/book"
        aria-label="Book your grocery order for store pickup or doorstep delivery"
        className="group relative mx-auto block max-w-7xl overflow-hidden rounded-[26px] border border-[#800020]/10 bg-[#FAF7EF] shadow-[0_14px_45px_rgba(32,33,36,0.08)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(32,33,36,0.13)]"
      >
        <div className="relative grid min-h-[320px] grid-cols-1 items-center gap-3 p-5 sm:min-h-[390px] sm:grid-cols-[1fr_220px] sm:gap-6 sm:px-12 sm:py-10 md:grid-cols-[1fr_360px]">
          <div className="relative z-10 order-2 sm:order-1">
            <span className="inline-flex items-center rounded-full bg-[#F7C928] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#202124] sm:text-xs">
              Easy Ordering
            </span>

            <h2 className="mt-3 max-w-xl text-[26px] font-extrabold leading-[1.08] tracking-tight text-[#800020] sm:text-4xl md:text-[42px]">
              Your Groceries,
              <br />
              Your Convenience.
            </h2>

            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#686868] sm:text-base">
              Book your grocery kit and choose how you want to receive it.
            </p>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#800020]/15 bg-white/80 px-3 py-2 text-xs font-bold text-[#202124] sm:text-sm">
                <MapPin size={15} className="text-[#800020]" />
                Pick Up From Store
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#168447]/20 bg-white/80 px-3 py-2 text-xs font-bold text-[#202124] sm:text-sm">
                <Truck size={15} className="text-[#168447]" />
                Doorstep Delivery
              </span>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#800020] px-5 py-3 text-sm font-bold text-white transition-all duration-300 group-hover:bg-[#650019]">
              Book Your Order
              <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>

            <p className="mt-2 text-[10px] font-medium text-[#686868] sm:text-xs">
              Free doorstep delivery up to 5 KM · Terms apply
            </p>
          </div>

          <div className="relative order-1 mx-auto flex h-[190px] w-full max-w-[250px] items-center justify-center sm:order-2 sm:h-[300px] sm:max-w-none">
            <div className="absolute h-40 w-40 rounded-full bg-[#F7C928]/30 blur-2xl sm:h-64 sm:w-64" />

            <div className="booking-flip-scene relative z-10 h-[185px] w-[190px] sm:h-[285px] sm:w-[260px]">
              <div className="booking-flip-inner">
                <div className="booking-flip-face booking-flip-front">
                  <Image
                    src="/images/Front@2x.png"
                    alt="Rashid Mega Mart booking card front"
                    fill
                    priority
                    sizes="(max-width: 640px) 145px, 190px"
                    className="object-contain drop-shadow-xl"
                  />
                </div>

                <div className="booking-flip-face booking-flip-back">
                  <Image
                    src="/images/Back@2x.png"
                    alt="Rashid Mega Mart booking card back"
                    fill
                    sizes="(max-width: 640px) 145px, 190px"
                    className="object-contain drop-shadow-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          .booking-flip-scene {
            perspective: 900px;
          }

          .booking-flip-inner {
            position: relative;
            width: 100%;
            height: 100%;
            transform-style: preserve-3d;
            animation: booking-card-flip 6s ease-in-out infinite;
          }

          .booking-flip-face {
            position: absolute;
            inset: 0;
            backface-visibility: hidden;
            -webkit-backface-visibility: hidden;
          }

          .booking-flip-back {
            transform: rotateY(180deg);
          }

          @keyframes booking-card-flip {
            0%, 38% {
              transform: rotateY(0deg);
            }
            50%, 88% {
              transform: rotateY(180deg);
            }
            100% {
              transform: rotateY(360deg);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .booking-flip-inner {
              animation: none;
            }
          }
        `}</style>
      </Link>
    </section>
  );
}