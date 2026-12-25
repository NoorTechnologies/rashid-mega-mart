import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <CartProvider>
      <Navbar />

      <main className="w-full">
        {children}
      </main>

      <Footer />
    </CartProvider>
  );
}

