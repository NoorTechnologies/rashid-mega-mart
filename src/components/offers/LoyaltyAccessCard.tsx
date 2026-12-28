
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, LockKeyhole } from "lucide-react";

export default function LoyaltyAccessCard() {
  const [customerNumber, setCustomerNumber] = useState("");
  const [pin, setPin] = useState("");

  return (
    <article className="flex min-h-[350px] w-full flex-col justify-between overflow-hidden rounded-xl bg-[#080808] p-5 text-white sm:min-h-[270px] sm:p-7 lg:min-h-[250px]">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Image
            src="/images/logo.png"
            alt="Rashid Mega Mart"
            width={38}
            height={38}
            className="h-9 w-9 shrink-0 rounded-full object-contain"
          />

          <span className="truncate text-xs font-bold tracking-wide">
            RASHID MEGA MART
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-white/55 sm:text-[10px]">
          <LockKeyhole size={12} />
          Member access
        </div>
      </div>

      {/* Main content */}
      <div className="mt-7 grid gap-6 sm:mt-5 sm:grid-cols-[1fr_1.1fr] sm:items-end">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55">
            Loyalty membership
          </p>

          <h2 className="text-[30px] font-bold leading-tight tracking-[-0.05em] sm:text-3xl lg:text-4xl">
            Your rewards.
          </h2>

          <p className="mt-2 max-w-[250px] text-xs leading-[1.6] text-white/60">
            Access exclusive customer offers with your membership details.
          </p>
        </div>

        {/* Access form */}
        <div className="grid grid-cols-2 gap-2.5">
          <label className="min-w-0">
            <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-white/55">
              Customer number
            </span>

            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={customerNumber}
              onChange={(event) =>
                setCustomerNumber(
                  event.target.value.replace(/\D/g, "").slice(0, 16)
                )
              }
              placeholder="Customer no."
              aria-label="Customer number"
              className="h-11 w-full min-w-0 rounded-md border border-white/15 bg-white/[0.06] px-3 text-xs text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#F7C928]"
            />
          </label>

          <label className="min-w-0">
            <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[0.12em] text-white/55">
              Access PIN
            </span>

            <input
              type="password"
              inputMode="numeric"
              autoComplete="off"
              value={pin}
              onChange={(event) =>
                setPin(event.target.value.replace(/\D/g, "").slice(0, 8))
              }
              placeholder="Enter PIN"
              aria-label="Access PIN"
              className="h-11 w-full min-w-0 rounded-md border border-white/15 bg-white/[0.06] px-3 text-xs text-white outline-none transition-colors placeholder:text-white/35 focus:border-[#F7C928]"
            />
          </label>

          <Link
            href="/contact"
            className="col-span-2 flex h-11 items-center justify-center gap-2 rounded-md bg-[#F7C928] px-3 text-xs font-bold text-[#202124] transition-colors hover:bg-white"
          >
            Request membership access
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 border-t border-white/15 pt-3">
        <p className="text-[10px] leading-5 text-white/50">
          Customer number and PIN are issued by the store owner.
        </p>
      </div>
    </article>
  );
}
