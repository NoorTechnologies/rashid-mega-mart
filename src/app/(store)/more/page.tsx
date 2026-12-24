"use client";

import Link from "next/link";
import {
  ArrowUpRight, ShoppingBag, Package, ShoppingCart, Truck,
  CreditCard, RefreshCcw, ShieldCheck, FileText, HelpCircle,
  Languages, MessageCircle, MapPin, Clock, ChevronDown,
  Phone, Store, BadgeCheck
} from "lucide-react";

const quickLinks = [
  { title: "Browse Grocery Kits", description: "Explore weekly and monthly essentials", href: "/kits", icon: Package, color: "bg-[#E8F4E9] text-[#168447]" },
  { title: "Your Shopping Cart", description: "Review items before checkout", href: "/cart", icon: ShoppingCart, color: "bg-[#FFF3D5] text-[#A56A00]" },
  { title: "Contact Us", description: "We're here to help you", href: "/contact", icon: Phone, color: "bg-[#F8E9EC] text-[#800020]" },
];

const policies = [
  { title: "Delivery Information", id: "delivery", icon: Truck, text: "We deliver across Rewa. Enjoy free delivery on eligible orders within 5 KM. Delivery availability and charges outside this area are confirmed by our team." },
  { title: "Payment Options", id: "payment", icon: CreditCard, text: "Pay conveniently through Cash on Delivery (COD) or UPI on delivery. Final order confirmation is provided by our store team." },
  { title: "Order Cancellation", id: "cancellation", icon: RefreshCcw, text: "To request a cancellation or change, contact our team as soon as possible. Requests are subject to order preparation and owner confirmation." },
  { title: "Privacy Information", id: "privacy", icon: ShieldCheck, text: "We use the information you share only to coordinate your grocery order and delivery. Avoid sharing passwords, OTPs or sensitive financial information." },
  { title: "Terms & Conditions", id: "terms", icon: FileText, text: "Orders are requests until confirmed by Rashid Mega Mart. Product availability, final pricing and delivery arrangements are confirmed by our team." },
];

const faqs = [
  { q: "Do I need to create an account?", a: "No. You can browse grocery kits and place an order without creating an account." },
  { q: "How do I confirm my order?", a: "Submit your order request and our store team will contact you to confirm availability and details." },
  { q: "Is home delivery available?", a: "Yes. We serve Rewa, with free delivery available up to 5 KM on eligible orders." },
  { q: "Which payment methods are accepted?", a: "You can pay by cash or UPI at the time of delivery." },
  { q: "Can I change or cancel an order?", a: "Contact our team promptly. Changes and cancellations depend on the order's preparation status." },
];

export default function MorePage() {
  return (
    <div className="min-h-screen bg-[#FAF7EF]">
      <section className="relative overflow-hidden bg-[#176B3A] px-5 pb-12 pt-10 text-white sm:px-8 sm:pt-14">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#F7C928]/15 blur-3xl" />
        <div className="relative mx-auto max-w-5xl">
          <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7D978]">
            <Store size={15} /> Rashid Mega Mart
          </div>
          <h1 className="max-w-xl text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl">
            Everything you need, <span className="text-[#F7C928]">all in one place.</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-white/80 sm:text-base">
            Helpful information, store policies and support for your shopping experience in Rewa.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-medium">
              <MapPin size={14} /> Rewa, Madhya Pradesh
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-medium">
              <BadgeCheck size={14} /> Easy WhatsApp ordering
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-9 sm:px-8 sm:py-12">
        <section>
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#168447]">Quick access</p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#202124]">Explore the store</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link key={item.title} href={item.href} className="group flex items-center gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#168447]/40 hover:shadow-lg">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                    <Icon size={22} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold text-[#202124]">{item.title}</span>
                    <span className="mt-1 block text-xs leading-5 text-[#777]">{item.description}</span>
                  </span>
                  <ArrowUpRight size={18} className="shrink-0 text-[#A5A096] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#168447]" />
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#168447]">Good to know</p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#202124]">Store information</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {policies.map((item) => {
              const Icon = item.icon;
              return (
                <article id={item.id} key={item.id} className="scroll-mt-24 rounded-2xl border border-[#E9E2D5] bg-white p-5 transition hover:border-[#168447]/40">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4E9] text-[#168447]">
                      <Icon size={19} />
                    </span>
                    <h3 className="font-bold text-[#202124]">{item.title}</h3>
                  </div>
                  <p className="text-sm leading-6 text-[#686868]">{item.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section id="faq" className="scroll-mt-24">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#168447]">Need answers?</p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#202124]">Frequently asked questions</h2>
          </div>
          <div className="divide-y divide-[#E9E2D5] overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white px-5">
            {faqs.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#202124] marker:hidden">
                  {item.q}
                  <ChevronDown size={18} className="shrink-0 text-[#168447] transition group-open:rotate-180" />
                </summary>
                <p className="pt-3 pr-6 text-sm leading-6 text-[#686868]">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section>
          <div className="relative overflow-hidden rounded-3xl bg-[#800020] p-6 text-white sm:p-9">
            <div className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full bg-[#F7C928]/15 blur-3xl" />
            <div className="relative">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                <MessageCircle size={25} />
              </div>
              <h2 className="text-2xl font-extrabold">Need a little help?</h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-white/75">
                Have a question about a kit, delivery or your order? Talk directly to our store team.
              </p>
              <a href="https://wa.me/918962531603" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#F7C928] px-5 py-3 text-sm font-extrabold text-[#202124] transition hover:bg-white">
                <img src="/Whatsapp-3d.svg" alt="" className="h-6 w-6 object-contain" />
                Chat on WhatsApp <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF3D5] text-[#966500]">
              <Languages size={21} />
            </span>
            <div>
              <h3 className="font-bold text-[#202124]">Language & preferences</h3>
              <p className="mt-1 text-xs text-[#777]">English and हिंदी support</p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-6 text-[#686868]">
            Language options are being prepared. The language selector will be available here when connected to the store-wide language settings.
          </p>
        </section>

        <section className="flex flex-col items-center gap-3 pb-3 text-center">
          <Link href="/admin/login" className="inline-flex items-center gap-2 rounded-full border border-[#E9D9B8] bg-[#FFF8E8] px-5 py-2.5 text-sm font-bold text-[#800020] transition hover:bg-[#F7EACB]">
            <ShieldCheck size={17} /> Admin Login <ArrowUpRight size={15} />
          </Link>
          <p className="text-xs text-[#898477]">Rashid Mega Mart · Rewa, Madhya Pradesh</p>
          <p className="text-xs font-medium text-[#898477]">Created with heart by Noor Technologies</p>
        </section>
      </div>
    </div>
  );
}
