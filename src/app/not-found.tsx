import Image from "next/image";
import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[85vh] items-center justify-center bg-[#FAF7EF] px-5 py-16">
      <div className="w-full max-w-lg text-center">

        <Link href="/" className="mb-8 inline-flex flex-col items-center">
          <Image
            src="/images/logo.png"
            alt="Rashid Mega Mart Logo"
            width={100}
            height={100}
            priority
            className="h-24 w-24 object-contain"
          />
          <span className="mt-2 text-lg font-extrabold text-[#800020]">
            Rashid Mega Mart
          </span>
        </Link>

        <div className="mx-auto flex size-24 items-center justify-center rounded-full bg-[#F7C928]/25">
          <span className="text-4xl font-black text-[#800020]">404</span>
        </div>

        <p className="mt-7 text-xs font-bold tracking-[0.2em] text-[#1F6F4A]">
          PAGE NOT FOUND
        </p>

        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#800020] sm:text-4xl">
          Oops! Page not found.
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#686868]">
          The page you are looking for may have been moved,
          removed or is temporarily unavailable.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#800020] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#660019]"
          >
            <Home size={17} />
            Back to Home
          </Link>

          <Link
            href="/kits"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#1F6F4A]/30 bg-white px-7 py-3 text-sm font-bold text-[#1F6F4A] transition hover:bg-[#1F6F4A]/5"
          >
            <ArrowLeft size={17} />
            Explore Grocery Kits
          </Link>
        </div>

        <p className="mt-12 text-xs font-medium text-[#686868]">
          Everyday essentials. Made simpler.
        </p>
      </div>
    </main>
  );
}
