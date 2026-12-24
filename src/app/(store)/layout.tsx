import Image from "next/image";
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
      <main className="min-h-screen pb-20 md:pb-0">
        {children}
      </main>
      <Footer />

      <section
        aria-label="Sponsored and Technology Partner: Al Noor Technologies"
        className="w-full overflow-hidden bg-[#FAF7EF] pb-24 md:pb-0"
      >
        <Image
          src="/Noor/al-noor-partner-banner.webp.png"
          alt="Crafted and engineered by Al Noor Technologies — Digital Solutions, Software and Technology Education"
          width={1728}
          height={576}
          sizes="100vw"
          className="block h-auto w-full"
        />
      </section>
    </CartProvider>
  );
}
