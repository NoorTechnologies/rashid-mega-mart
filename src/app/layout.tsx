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
  metadataBase: new URL("https://rashid-mega-mart-alpha.vercel.app"),
  title: {
    default: "Rashid Mega Mart | Rewa",
    template: "%s | Rashid Mega Mart",
  },
  description:
    "Everyday essentials and grocery kits delivered in Ghoghar, Rewa.",
  openGraph: {
    title: "Rashid Mega Mart | Rewa",
    description:
      "Everyday essentials and grocery kits delivered in Ghoghar, Rewa.",
    url: "/",
    siteName: "Rashid Mega Mart",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Rashid Mega Mart - Everyday Essentials. Made Simpler.",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rashid Mega Mart | Rewa",
    description:
      "Everyday essentials and grocery kits delivered in Ghoghar, Rewa.",
    images: [
      {
        url: "/og-image.jpg",
        alt: "Rashid Mega Mart - Everyday Essentials. Made Simpler.",
      },
    ],
  },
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
