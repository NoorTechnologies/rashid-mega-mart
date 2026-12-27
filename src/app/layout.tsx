import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Loader from "@/components/layout/Loader";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rashid Mega Mart | Rewa",
  description: "Grocery kits and everyday essentials delivered in Rewa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={roboto.variable}>
      <body className="font-sans antialiased bg-[#FAF7EF] text-[#202124]">
        <Loader />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
