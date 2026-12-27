"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

interface RouteFadeProps {
  children: ReactNode;
  variant?: "store" | "admin";
}

export default function RouteFade({
  children,
  variant = "store",
}: RouteFadeProps) {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      data-transition-variant={variant}
      className="route-fade-enter will-change-[opacity,transform]"
    >
      {children}
    </div>
  );
}
