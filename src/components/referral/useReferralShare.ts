"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useReferralShare(referralCode: string) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyCode = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
    } catch {
      window.prompt("Copy referral code:", referralCode);
    }
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  }, [referralCode]);

  const shareCode = useCallback(() => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const url = `${origin}/?ref=${encodeURIComponent(referralCode)}`;
    const message = [
      "Rashid Mega Mart se grocery order karein!",
      `Referral code: ${referralCode}`,
      url,
      "Benefits verified by the owner on WhatsApp.",
    ].join("\n");
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }, [referralCode]);

  return { copied, copyCode, shareCode };
}
