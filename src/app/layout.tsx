import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Loader from "@/components/layout/Loader";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Rashid Mega Mart",
  description: "Your everyday grocery shopping destination.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} font-sans antialiased`}>
        <SmoothScrollProvider>
          <Loader />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}




