import { groceryKits } from "@/data/kits";
import RouteFade from "@/components/transitions/RouteFade";
import Navbar from "@/components/layout/Navbar";
import { CartProvider } from "@/context/CartContext";
import ReferFloatingBanner from "@/components/referral/ReferFloatingBanner";

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CartProvider>
      <Navbar kits={groceryKits.map((kit) => ({ slug: kit.slug, name: kit.name, price: kit.price, mrp: kit.mrp, savings: kit.savings, subtitle: `${kit.items.length} items · ${kit.description}` }))} />

      <main className="pt-[60px] sm:pt-[74px] pb-28 md:pb-10 w-full">
        <RouteFade variant="store">{children}</RouteFade>
      </main>

      <ReferFloatingBanner referralCode="RASHID50" />
    </CartProvider>
  );
}