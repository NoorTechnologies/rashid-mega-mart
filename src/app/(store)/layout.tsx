import RouteFade from "@/components/transitions/RouteFade";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import ReferFloatingBanner from "@/components/referral/ReferFloatingBanner";

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CartProvider>
      <Navbar />

      <main className="w-full">
        <RouteFade variant="store">{children}</RouteFade>
      </main>

      <Footer />
      <ReferFloatingBanner referralCode="RASHID50" />
    </CartProvider>
  );
}

