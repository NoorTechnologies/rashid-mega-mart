import type { Metadata } from "next";
import { Comfortaa, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Loader from "@/components/layout/Loader";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const comfortaa = Comfortaa({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-comfortaa",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-serif",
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
      <body className={`${comfortaa.variable} ${instrumentSerif.variable} font-sans antialiased`}>
        <SmoothScrollProvider>
          <Loader />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}



