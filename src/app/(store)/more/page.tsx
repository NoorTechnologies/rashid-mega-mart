"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Package,
  ShoppingCart,
  Phone,
  Truck,
  CreditCard,
  RefreshCcw,
  ShieldCheck,
  FileText,
  ChevronDown,
  MessageCircle,
  MapPin,
  Store,
  BadgeCheck,
} from "lucide-react";

const quickLinks = [
  {
    title: "Grocery Kits",
    description: "Weekly & monthly essentials",
    href: "/kits",
    icon: Package,
    tone: "bg-[#EAF4E9] text-[#168447]",
  },
  {
    title: "Shopping Cart",
    description: "Review your selected items",
    href: "/cart",
    icon: ShoppingCart,
    tone: "bg-[#FFF4D8] text-[#966500]",
  },
  {
    title: "Contact Us",
    description: "Get in touch with our team",
    href: "/contact",
    icon: Phone,
    tone: "bg-[#F8E9EC] text-[#800020]",
  },
  ];

const information = [
  {
    title: "Delivery Information",
    id: "delivery",
    icon: Truck,
    text: "We deliver across Rewa. Free delivery is available on eligible orders within 5 KM. Charges outside this area are confirmed by our team.",
  },
  {
    title: "Payment Options",
    id: "payment",
    icon: CreditCard,
    text: "Pay conveniently through Cash on Delivery (COD) or UPI at the time of delivery.",
  },
  {
    title: "Cancellation Policy",
    id: "cancellation",
    icon: RefreshCcw,
    text: "For order changes or cancellation, contact our team as soon as possible. Requests depend on the order preparation status.",
  },
  {
    title: "Privacy Information",
    id: "privacy",
    icon: ShieldCheck,
    text: "Information shared with us is used to coordinate your grocery order and delivery. Never share passwords or OTPs.",
  },
  {
    title: "Terms & Conditions",
    id: "terms",
    icon: FileText,
    text: "Orders are requests until confirmed by Rashid Mega Mart. Product availability, final pricing and delivery details are confirmed by our team.",
  },
];

const faqs = [
  {
    q: "Do I need to create an account?",
    a: "No. You can browse our grocery kits and place an order without creating an account.",
  },
  {
    q: "How is my order confirmed?",
    a: "After receiving your order request, our store team will contact you to confirm availability and order details.",
  },
  {
    q: "Is free home delivery available?",
    a: "Free delivery is available on eligible orders within 5 KM. We also serve other areas of Rewa; delivery charges are confirmed by our team.",
  },
  {
    q: "Which payment methods are accepted?",
    a: "You can pay by cash or UPI at the time of delivery.",
  },
  {
    q: "Can I change or cancel my order?",
    a: "Yes, contact our team promptly. Changes and cancellations depend on the order preparation status.",
  },
];

export default function MorePage() {
  return (
    <main className="min-h-screen bg-[#FAF7EF] px-4 pb-10 pt-5 sm:px-6 sm:pt-8">
      <div className="mx-auto max-w-5xl">

        {/* Page heading */}
        <section className="rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4E9] text-[#168447]">
              <Store size={22} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#168447]">
                Rashid Mega Mart
              </p>
              <h1 className="mt-0.5 text-2xl font-extrabold tracking-tight text-[#202124] sm:text-3xl">
                More information
              </h1>
            </div>
          </div>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[#686868]">
            Everything you need to know about shopping, delivery and support.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F1E9] px-3 py-2 text-xs font-semibold text-[#55534D]">
              <MapPin size={13} className="text-[#168447]" />
              Rewa, Madhya Pradesh
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4E9] px-3 py-2 text-xs font-semibold text-[#168447]">
              <BadgeCheck size={13} />
              Easy WhatsApp ordering
            </span>
          </div>
        </section>

        {/* Quick links */}
        <section className="mt-7">
          <div className="mb-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#168447]">
              Quick access
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-[#202124]">
              Explore the store
            </h2>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex min-w-0 items-center gap-3 rounded-xl border border-[#E9E2D5] bg-white p-3.5 transition-all duration-200 hover:border-[#168447]/40 hover:shadow-md sm:p-4"
                >
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.tone}`}>
                    <Icon size={20} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-[#202124]">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-5 text-[#777]">
                      {item.description}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-[#AAA49A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#168447]"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Store information */}
        <section className="mt-7">
          <div className="mb-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#168447]">
              Store details
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-[#202124]">
              Good to know
            </h2>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {information.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-24 rounded-xl border border-[#E9E2D5] bg-white p-4 transition-colors hover:border-[#168447]/30 sm:p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF4E9] text-[#168447]">
                      <Icon size={18} />
                    </span>
                    <h3 className="text-sm font-bold text-[#202124]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-[13px] leading-6 text-[#686868]">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mt-7 scroll-mt-24">
          <div className="mb-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#168447]">
              Help & support
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-[#202124]">
              Frequently asked questions
            </h2>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#E9E2D5] bg-white px-4 sm:px-5">
            {faqs.map((item, index) => (
              <details
                key={item.q}
                className={`group py-3.5 ${
                  index !== faqs.length - 1
                    ? "border-b border-[#EEE9DF]"
                    : ""
                }`}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[13px] font-bold text-[#202124] marker:hidden [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <ChevronDown
                    size={17}
                    className="shrink-0 text-[#168447] transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>

                <p className="max-w-2xl pt-2.5 pr-5 text-[13px] leading-6 text-[#686868]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Technology Partner */}
        <section className="mt-7 overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white">
          <div className="grid h-1 grid-cols-4">
            <span className="bg-[#800020]" />
            <span className="bg-[#F7C928]" />
            <span className="bg-[#168447]" />
            <span className="bg-[#159A9C]" />
          </div>

          <div className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart"
                width={48}
                height={48}
                className="size-11 rounded-lg object-contain"
              />
              <span className="h-8 w-px bg-[#E9E2D5]" />
              <Image
                src="/Noor/Stamp.png"
                alt="Al Noor Technologies"
                width={48}
                height={48}
                className="size-11 object-contain"
              />
              <div className="min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#168447]">
                  Technology Partner
                </p>
                <h2 className="text-lg font-black tracking-tight text-[#202124] sm:text-xl">
                  Al Noor Technologies
                </h2>
              </div>
            </div>

            <p className="mt-3 max-w-2xl text-[13px] leading-6 text-[#686868]">
              The technology and creative team behind the Rashid Mega Mart digital experience.
              Focused on modern web development, thoughtful UI/UX, responsive interfaces
              and practical digital solutions.
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {["Design & UI/UX", "Web Development", "Digital Experiences"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#E9E2D5] bg-[#FAF7EF] px-3 py-1.5 text-[10px] font-bold text-[#55534D]"
                >
                  {item}
                </span>
              ))}
            </div>

            <Link
              href="/developer"
              className="group mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#800020] px-4 text-xs font-extrabold text-white shadow-[0_3px_0_#4A0012] transition hover:-translate-y-0.5 hover:bg-[#650019] active:translate-y-0"
            >
              Discover the Developers
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </section>

        {/* WhatsApp support */}
        <section className="mt-7 overflow-hidden rounded-2xl bg-[#800020] p-5 text-white sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <MessageCircle size={21} />
              </span>

              <div>
                <h2 className="text-lg font-extrabold">
                  Need a little help?
                </h2>
                <p className="mt-1 max-w-md text-xs leading-5 text-white/75 sm:text-sm">
                  Questions about grocery kits, delivery or your order? Our team is here to help.
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/918962531603"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#F7C928] px-5 text-sm font-extrabold text-[#202124] transition hover:bg-white"
            >
              <Image
                src="/Whatsapp-3d.svg"
                alt=""
                width={20}
                height={20}
                unoptimized
                className="h-5 w-5 object-contain"
              />
              Chat on WhatsApp
              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        {/* Language and admin */}
        <section className="mt-5 flex flex-col gap-3 rounded-xl border border-[#E9E2D5] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <p className="text-sm font-bold text-[#202124]">
              Language preferences
            </p>
            <p className="mt-1 text-xs text-[#777]">
              English and हिंदी · Use the language option in the navigation.
            </p>
          </div>

          <Link
            href="/admin/login"
            className="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-full border border-[#E9D9B8] bg-[#FFF8E8] px-4 text-xs font-bold text-[#800020] transition hover:bg-[#F7EACB] sm:self-auto"
          >
            <ShieldCheck size={15} />
            Admin Login
            <ArrowUpRight size={14} />
          </Link>
        </section>

        {/* Footer */}
        <footer className="pb-2 pt-6 text-center">
          <p className="text-xs font-semibold text-[#777267]">
            Rashid Mega Mart · Rewa, Madhya Pradesh
          </p>
          <p className="mt-1.5 text-[11px] text-[#969084]">
            Designed & Developed by Al Noor Technologies
          </p>
        </footer>

      </div>
    </main>
  );
}

