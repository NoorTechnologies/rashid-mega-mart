"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Sparkles,
  ShoppingBag,
} from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter your email and password.");
      return;
    }

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setMessage("Frontend preview only. Supabase Auth is required for secure login.");
    }, 500);
  }

  return (
    <main className="login-shell relative min-h-screen overflow-hidden px-4 py-8 text-[#29382E] sm:px-7 lg:px-12">
      <div className="login-orb login-orb-one" />
      <div className="login-orb login-orb-two" />
      <div className="login-orb login-orb-three" />
      <div className="login-grid" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-[1320px] items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">

        {/* Desktop brand section */}
        <section className="hidden lg:flex lg:min-h-[680px] lg:flex-col lg:justify-between lg:py-8">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/80 bg-white/55 px-5 py-3 shadow-lg shadow-[#71816D]/10 backdrop-blur-xl">
              <span className="flex size-9 items-center justify-center rounded-full bg-[#E5F1E6] text-[#24834E]">
                <ShieldCheck size={18} />
              </span>
              <span className="text-[11px] font-extrabold tracking-[.16em] text-[#536258]">
                ADMINISTRATOR WORKSPACE
              </span>
            </div>

            <div className="mt-14 flex items-center gap-5">
              <div className="flex size-24 items-center justify-center rounded-[28px] border border-white/90 bg-white/75 p-3 shadow-xl shadow-[#71816D]/15 backdrop-blur-xl">
                <Image src="/images/logo.png" alt="Rashid Mega Mart" width={100} height={100} className="h-full w-full object-contain" priority />
              </div>
              <div>
                <p className="text-xs font-extrabold tracking-[.22em] text-[#B58A27]">WELCOME TO</p>
                <h1 className="mt-1 text-3xl font-black tracking-tight">Rashid Mega Mart</h1>
                <p className="mt-1 text-sm text-[#78847A]">Store management, made simple.</p>
              </div>
            </div>

            <h2 className="mt-16 max-w-xl text-5xl font-black leading-[1.12] tracking-[-.045em] xl:text-[64px]">
              Your store.
              <br />
              Your <span className="bg-gradient-to-r from-[#C69A35] via-[#D9A64B] to-[#3C9B68] bg-clip-text text-transparent">control.</span>
              <br />
              Your growth.
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-[#778278]">
              A dedicated workspace to manage grocery kits, products, orders and everyday store operations.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {[
                { icon: ShoppingBag, label: "Order management" },
                { icon: LockKeyhole, label: "Admin workspace" },
                { icon: Sparkles, label: "Simple operations" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-4 py-3 text-xs font-bold text-[#637066] shadow-md shadow-[#71816D]/5 backdrop-blur-lg">
                  <Icon size={15} className="text-[#B58A27]" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-[66px] w-[142px] items-center justify-center rounded-2xl border border-white/90 bg-white/70 px-4 shadow-lg shadow-[#71816D]/10">
              <Image src="/Noor/Stamp.png" alt="Al Noor Technologies" width={125} height={55} className="h-12 w-full object-contain" />
            </div>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[.2em] text-[#9A9F94]">Designed & managed by</p>
              <p className="mt-1 text-sm font-extrabold text-[#46564A]">Al Noor Technologies</p>
            </div>
          </div>
        </section>

        {/* Login section */}
        <section className="mx-auto w-full max-w-[490px]">

          <div className="hidden">
            <div className="flex size-[82px] items-center justify-center rounded-[25px] border border-white/90 bg-white/75 p-3 shadow-xl shadow-[#71816D]/15">
              <Image src="/images/logo.png" alt="Rashid Mega Mart" width={90} height={90} className="h-full w-full object-contain" priority />
            </div>
            <h1 className="mt-3 text-[25px] font-black tracking-tight">Rashid Mega Mart</h1>
            <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[.23em] text-[#B58A27]">Admin workspace</p>
          </div>

          <div className="glass-card relative overflow-hidden rounded-[32px] p-6 sm:p-9 md:p-10">
            <div className="absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#D7B45C] to-transparent" />
            <div className="absolute -right-20 -top-24 size-64 rounded-full bg-[#DCEBDD]/65 blur-[65px]" />
            <div className="absolute -bottom-24 -left-20 size-56 rounded-full bg-[#F5E6CB]/70 blur-[65px]" />

            <div className="relative">

              {/* CENTERED RASHID MEGA MART LOGO */}
              <div className="mb-8 flex flex-col items-center text-center">
                <div className="flex size-[112px] items-center justify-center rounded-[30px] border border-white bg-white/85 p-4 shadow-[0_15px_40px_rgba(75,91,67,.14)] backdrop-blur-xl sm:size-[124px]">
                  <Image
                    src="/images/logo.png"
                    alt="Rashid Mega Mart"
                    width={130}
                    height={130}
                    className="h-full w-full object-contain"
                    priority
                  />
                </div>
                <h2 className="mt-4 text-[23px] font-black tracking-tight text-[#29382E]">
                  Rashid Mega Mart
                </h2>
                <p className="mt-1 text-[10px] font-extrabold uppercase tracking-[.22em] text-[#A47B24]">
                  Official Admin Portal
                </p>
              </div>

              <div className="mb-7 flex size-[54px] items-center justify-center rounded-[18px] border border-white bg-gradient-to-br from-[#FFF5D8] to-[#F3D995] text-[#80621F] shadow-lg shadow-[#B79139]/15">
                <LockKeyhole size={24} />
              </div>

              <p className="text-[10px] font-black uppercase tracking-[.24em] text-[#39865A]">
                Secure workspace
              </p>
              <h3 className="mt-2 text-[32px] font-black tracking-[-.04em] text-[#29382E] sm:text-[36px]">
                Welcome back
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#818A80]">
                Sign in to access your store dashboard.
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <label className="block">
                  <span className="mb-2 block text-xs font-extrabold text-[#566257]">Email address</span>
                  <span className="login-input-wrap flex h-[54px] items-center gap-3 rounded-[15px] px-4 transition">
                    <Mail size={17} className="shrink-0 text-[#8C998D]" />
                    <input
                      type="email"
                      autoComplete="username"
                      required
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="admin@example.com"
                      className="login-input h-full w-full min-w-0 bg-transparent text-sm text-[#344238] outline-none placeholder:text-[#A7AEA5]"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-extrabold text-[#566257]">Password</span>
                  <span className="login-input-wrap flex h-[54px] items-center gap-3 rounded-[15px] px-4 transition">
                    <LockKeyhole size={17} className="shrink-0 text-[#8C998D]" />
                    <input
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter your password"
                      className="login-input h-full w-full min-w-0 bg-transparent text-sm text-[#344238] outline-none placeholder:text-[#A7AEA5]"
                    />
                    <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="shrink-0 text-[#8C998D] transition hover:text-[#39865A]">
                      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                    </button>
                  </span>
                </label>

                <div className="flex items-center justify-between gap-3">
                  <label className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-[#778278]">
                    <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="size-4 accent-[#278653]" />
                    Remember me
                  </label>
                  <button type="button" onClick={() => setMessage("Password recovery will be available after authentication is connected.")} className="text-xs font-extrabold text-[#A47B24] transition hover:text-[#39865A]">
                    Forgot password?
                  </button>
                </div>

                {message && (
                  <div role="status" className="rounded-[14px] border border-[#D9C58C] bg-[#FFF7DF]/90 px-4 py-3 text-xs leading-5 text-[#80651F]">
                    {message}
                  </div>
                )}

                <button type="submit" disabled={loading} className="group flex h-[56px] w-full items-center justify-center gap-3 rounded-[15px] bg-gradient-to-r from-[#238451] via-[#2C9860] to-[#38A66B] text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(43,139,87,.22)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(43,139,87,.3)] disabled:cursor-wait disabled:opacity-70">
                  {loading ? "Please wait..." : "Sign in to dashboard"}
                  {!loading && <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />}
                </button>
              </form>

              <div className="my-7 flex items-center gap-3">
                <div className="h-px flex-1 bg-[#DDE3D9]" />
                <span className="text-[9px] font-black uppercase tracking-[.18em] text-[#A0A99E]">Admin access only</span>
                <div className="h-px flex-1 bg-[#DDE3D9]" />
              </div>

              <div className="flex items-center justify-center gap-2 text-center text-[11px] font-medium leading-5 text-[#899389]">
                <ShieldCheck size={15} className="shrink-0 text-[#39865A]" />
                Authorized store administrators only
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3 lg:hidden">
            <Image src="/Noor/Stamp.png" alt="Al Noor Technologies" width={86} height={34} className="h-8 w-[76px] object-contain" />
            <span className="text-[10px] font-semibold text-[#879187]">Managed by Al Noor Technologies</span>
          </div>

          <p className="mt-6 text-center text-[10px] font-semibold tracking-wide text-[#9AA197]">
            © {new Date().getFullYear()} Rashid Mega Mart. All rights reserved.
          </p>
        </section>
      </div>

      <style jsx global>{`
        .login-shell {
          background:
            radial-gradient(ellipse at 8% 12%, rgba(198,225,195,.72), transparent 34%),
            radial-gradient(ellipse at 92% 16%, rgba(248,225,174,.62), transparent 32%),
            radial-gradient(ellipse at 78% 92%, rgba(241,213,194,.62), transparent 34%),
            linear-gradient(135deg,#f8f6ed 0%,#f1f2e8 48%,#fbf3e7 100%);
        }
        .login-grid {
          position:absolute;
          inset:0;
          pointer-events:none;
          opacity:.22;
          background-image:
            linear-gradient(rgba(109,133,108,.10) 1px,transparent 1px),
            linear-gradient(90deg,rgba(109,133,108,.10) 1px,transparent 1px);
          background-size:58px 58px;
          mask-image:linear-gradient(to bottom,black,transparent 88%);
        }
        .login-orb {
          position:absolute;
          pointer-events:none;
          border-radius:9999px;
          filter:blur(2px);
          animation:loginFloat 13s ease-in-out infinite;
        }
        .login-orb-one {
          width:190px;height:190px;left:5%;top:48%;
          background:radial-gradient(circle,rgba(117,183,130,.23),transparent 70%);
        }
        .login-orb-two {
          width:230px;height:230px;right:5%;top:8%;
          background:radial-gradient(circle,rgba(230,190,105,.25),transparent 70%);
          animation-delay:-4s;
        }
        .login-orb-three {
          width:210px;height:210px;right:28%;bottom:0;
          background:radial-gradient(circle,rgba(217,157,130,.18),transparent 70%);
          animation-delay:-7s;
        }
        .glass-card {
          border:1px solid rgba(255,255,255,.82);
          background:linear-gradient(145deg,rgba(255,255,255,.76),rgba(255,255,255,.48));
          box-shadow:0 30px 90px rgba(91,105,75,.14),inset 0 1px 0 rgba(255,255,255,.95);
          backdrop-filter:blur(28px);
          -webkit-backdrop-filter:blur(28px);
        }
        .login-input-wrap {
          border:1px solid rgba(213,221,207,.95);
          background:rgba(255,255,255,.56);
          box-shadow:inset 0 1px 3px rgba(78,94,72,.035),0 5px 16px rgba(85,100,76,.035);
        }
        .login-input-wrap:focus-within {
          border-color:rgba(57,134,90,.58);
          background:rgba(255,255,255,.82);
          box-shadow:0 0 0 4px rgba(57,134,90,.09);
        }
        .login-input:-webkit-autofill,
        .login-input:-webkit-autofill:hover,
        .login-input:-webkit-autofill:focus {
          -webkit-text-fill-color:#344238 !important;
          -webkit-box-shadow:0 0 0 1000px #f7f8f2 inset !important;
          transition:background-color:9999s ease-in-out 0s;
          caret-color:#344238;
        }
        @keyframes loginFloat {
          0%,100%{transform:translate3d(0,0,0) scale(1)}
          50%{transform:translate3d(18px,-24px,0) scale(1.06)}
        }
        @media(prefers-reduced-motion:reduce) {
          .login-orb{animation:none!important}
          *,*::before,*::after{scroll-behavior:auto!important}
        }
      `}</style>
    </main>
  );
}

