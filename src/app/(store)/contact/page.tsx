"use client";

import Image from "next/image";
import {
  MapPin,
  Phone,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  CreditCard,
  ClipboardCheck,
  Clock3,
} from "lucide-react";

const WHATSAPP = "https://wa.me/918962531603";
const PHONE = "tel:+918962531603";

const contactCards = [
  {
    title: "WhatsApp us",
    description: "Quick assistance with your grocery enquiries.",
    action: "Start a conversation",
    href: WHATSAPP,
    type: "whatsapp",
    tone: "bg-[#EAF4E9]",
  },
  {
    title: "Call us",
    description: "Speak directly with our store team.",
    action: "+91 89625 31603",
    href: PHONE,
    type: "phone",
    tone: "bg-[#FFF1CF]",
  },
  {
    title: "Our location",
    description: "Ghoghar, Rewa, Madhya Pradesh.",
    action: "View on map",
    href: "https://www.google.com/maps/search/?api=1&query=Ghoghar+Rewa+Madhya+Pradesh",
    type: "location",
    tone: "bg-[#F8E8E9]",
  },
];

const benefits = [
  {
    title: "Free delivery",
    description: "Free delivery available up to 5 KM.",
    icon: Truck,
    tone: "bg-[#E8F3E9] text-[#28764B]",
  },
  {
    title: "Easy payment",
    description: "Cash or UPI payment on delivery.",
    icon: CreditCard,
    tone: "bg-[#FFF2D5] text-[#A47719]",
  },
  {
    title: "Order confirmation",
    description: "Orders are confirmed by our store team.",
    icon: ClipboardCheck,
    tone: "bg-[#F8E8E9] text-[#800020]",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FAF7EF] pb-24 text-[#29251F]">
      <div className="mx-auto max-w-6xl px-4 pb-6 pt-4 sm:px-6 sm:pt-8">

        {/* HERO */}
        <section className="mx-auto max-w-xl text-center">
          <div className="mx-auto flex size-[76px] items-center justify-center rounded-[23px] border border-[#EEE4CF] bg-white p-3 shadow-[0_8px_24px_rgba(91,54,35,.08)]">
            <Image
              src="/images/logo.png"
              alt="Rashid Mega Mart"
              width={80}
              height={80}
              priority
              className="h-full w-full object-contain"
            />
          </div>

          <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[.22em] text-[#9B762D]">
            We're here to help
          </p>

          <h1 className="mt-2 text-[34px] font-black leading-[1.08] tracking-[-.045em] sm:text-5xl">
            Let’s talk{" "}
            <span className="text-[#800020]">groceries.</span>
          </h1>

          <p className="mx-auto mt-3 max-w-sm text-[13px] leading-6 text-[#777064]">
            Need help with your grocery kit, an order enquiry or anything else?
            We're just a message away.
          </p>

          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="mx-auto mt-5 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-[#800020] px-5 py-3 text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(128,0,32,.18)] transition hover:-translate-y-0.5 hover:bg-[#650019]"
          >
            <Image
              src="/Whatsapp-3d.svg"
              alt=""
              width={23}
              height={23}
              unoptimized
              className="size-6 object-contain"
            />
            Chat with us on WhatsApp
            <ArrowUpRight size={16} />
          </a>
        </section>

        {/* CONTACT OPTIONS */}
        <section className="mx-auto mt-5 grid max-w-4xl gap-3 sm:mt-7 sm:grid-cols-3">
          {contactCards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              target={card.type === "location" || card.type === "whatsapp" ? "_blank" : undefined}
              rel={card.type === "location" || card.type === "whatsapp" ? "noreferrer" : undefined}
              className="group rounded-[19px] border border-[#EDE5D8] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-[#D9C18A] hover:shadow-[0_12px_30px_rgba(76,53,32,.07)]"
            >
              <div className={`flex size-9 items-center justify-center rounded-xl ${card.tone}`}>
                {card.type === "whatsapp" ? (
                  <Image
                    src="/Whatsapp-3d.svg"
                    alt="WhatsApp"
                    width={24}
                    height={24}
                    unoptimized
                    className="size-6 object-contain"
                  />
                ) : card.type === "phone" ? (
                  <Phone size={17} className="text-[#A47719]" />
                ) : (
                  <MapPin size={17} className="text-[#800020]" />
                )}
              </div>

              <h2 className="mt-3 text-[14px] font-extrabold">{card.title}</h2>
              <p className="mt-1 text-[11px] leading-5 text-[#81796D]">
                {card.description}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#800020]">
                {card.action}
                <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </section>

        {/* OWNER */}
        <section className="mx-auto mt-5 max-w-4xl overflow-hidden sm:mt-7 rounded-[23px] border border-[#E9DFC9] bg-gradient-to-br from-[#F2EBDD] via-[#F8F4E9] to-[#E9EFE3] p-4 sm:p-6">
          <div className="grid items-center gap-5 sm:grid-cols-[140px_1fr]">
            <div className="mx-auto flex size-[112px] items-center justify-center rounded-[25px] border border-white bg-white p-4 shadow-sm sm:size-[130px]">
              <Image
                src="/images/logo.png"
                alt="Rashid Mega Mart"
                width={120}
                height={120}
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <p className="text-[9px] font-black uppercase tracking-[.2em] text-[#9B762D]">
                Meet the owner
              </p>
              <h2 className="mt-1 text-[25px] font-black tracking-tight">
                Mohd Rashid
              </h2>
              <p className="text-[11px] font-semibold text-[#28764B]">
                Rashid Mega Mart
              </p>

              <p className="mt-3 max-w-xl text-[12px] leading-[1.8] text-[#70695E]">
                We are committed to making everyday grocery shopping simple
                and convenient for families across Rewa. Your trust and
                satisfaction matter to us.
              </p>

              <div className="mt-3 flex items-start gap-2 text-[11px] text-[#625C52]">
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#28764B]" />
                <span>Ghoghar, Rewa, Madhya Pradesh</span>
              </div>

              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#28764B] px-4 py-2.5 text-[11px] font-bold text-white transition hover:bg-[#1E5B39]"
              >
                <Image
                  src="/Whatsapp-3d.svg"
                  alt=""
                  width={19}
                  height={19}
                  unoptimized
                  className="size-5 object-contain"
                />
                Contact Mohd Rashid
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* WHAT TO EXPECT */}
        <section className="mx-auto mt-6 max-w-4xl sm:mt-8">
          <div className="mb-4 text-center">
            <p className="text-[9px] font-black uppercase tracking-[.2em] text-[#9B762D]">
              Shopping made simple
            </p>
            <h2 className="mt-1 text-[23px] font-black tracking-tight">
              Here’s what you can expect
            </h2>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {benefits.map(({ title, description, icon: Icon, tone }) => (
              <div
                key={title}
                className="flex items-center gap-3 rounded-[16px] border border-[#EDE5D8] bg-white p-3.5"
              >
                <div className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                  <Icon size={19} />
                </div>
                <div>
                  <h3 className="text-[12px] font-extrabold">{title}</h3>
                  <p className="mt-1 text-[10px] leading-4 text-[#81796D]">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto mt-7 max-w-4xl rounded-[22px] bg-gradient-to-r from-[#28764B] to-[#17603B] px-5 py-6 text-center text-white shadow-[0_12px_28px_rgba(40,118,75,.16)] sm:px-8">
          <div className="mx-auto flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/10">
            <Clock3 size={20} />
          </div>
          <h2 className="mt-3 text-[21px] font-black tracking-tight">
            Need a little help?
          </h2>
          <p className="mx-auto mt-1 max-w-sm text-[11px] leading-5 text-white/75">
            Talk to our friendly team. We’re always happy to help with your
            grocery shopping.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-[11px] font-extrabold text-[#28764B] transition hover:bg-[#FFF2D5]"
          >
            <Image
              src="/Whatsapp-3d.svg"
              alt=""
              width={19}
              height={19}
              unoptimized
              className="size-5 object-contain"
            />
            Message us now
            <ArrowUpRight size={14} />
          </a>
        </section>

        {/* TRUST FOOTER */}
        <div className="mt-6 flex items-center justify-center gap-2 text-center text-[10px] text-[#8B8377]">
          <ShieldCheck size={14} className="text-[#28764B]" />
          Your neighbourhood grocery store · Rashid Mega Mart
        </div>
      </div>
    </main>
  );
}

