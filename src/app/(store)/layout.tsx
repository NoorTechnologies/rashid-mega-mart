import { groceryKits } from "@/data/kits";
import RouteFade from "@/components/transitions/RouteFade";
import Navbar from "@/components/layout/Navbar";
import { CartProvider } from "@/context/CartContext";

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CartProvider>
      <Navbar kits={groceryKits.map((kit) => ({ slug: kit.slug, name: kit.name, price: kit.price, mrp: kit.mrp, savings: kit.savings, subtitle: `${kit.items.length} items Â· ${kit.description}` }))} />

      <main className="pt-[60px] sm:pt-[74px] pb-28 md:pb-10 w-full">
        <RouteFade variant="store">{children}</RouteFade>
      </main>
    </CartProvider>
  );
}

