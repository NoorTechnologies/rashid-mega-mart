import type { ReactNode } from "react";
import RouteFade from "@/components/transitions/RouteFade";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <RouteFade variant="admin">{children}</RouteFade>;
}
