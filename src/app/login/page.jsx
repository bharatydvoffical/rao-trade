"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [registered, setRegistered] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      name: form.get("name") || undefined,
      email: form.get("email"),
      password: form.get("password"),
    };
    const endpoint = registered ? "/api/auth/register" : "/api/auth/login";
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json();
    if (!response.ok) {
      window.alert(data.error || "Authentication failed.");
      return;
    }
    window.location.href = "/dashboard";
  }

  return (
    <main className="grid min-h-screen bg-[#eef4ff] lg:grid-cols-[1fr_1fr]">
      <section className="hidden items-center justify-center bg-[linear-gradient(135deg,#1d66f5,#123b83)] p-12 text-white lg:flex">
        <div className="max-w-[480px]">
          <Link href="/" className="mb-16 flex items-center gap-2 text-sm font-black"><ArrowLeft size={18} /> Back to website</Link>
          <p className="text-sm font-black uppercase tracking-[.18em] text-[#bcd0ff]">Rao Trade Academy</p>
          <h1 className="mt-5 text-5xl font-black leading-tight">Learn markets in a risk-free practice space.</h1>
          <p className="mt-6 text-lg leading-8 text-[#d7e3ff]">Track your progress, practise strategies and build responsible trading habits.</p>
        </div>
      </section>
      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-[420px] rounded-[28px] bg-white p-7 shadow-[0_20px_60px_rgba(45,82,140,.12)] sm:p-9">
          <Link href="/" className="mb-7 inline-flex items-center gap-2 text-sm font-bold text-[#1d66f5] lg:hidden"><ArrowLeft size={16} /> Website</Link>
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#1d66f5] text-sm font-black text-white">RT</span>
          <h2 className="mt-6 text-3xl font-black text-[#13233a]">{registered ? "Create account" : "Welcome back"}</h2>
          <p className="mt-2 text-sm text-[#718096]">{registered ? "Start your free Rao Trade profile" : "Log in to your practice account"}</p>
          <form onSubmit={submit} className="mt-7 grid gap-4">
            {registered && (
              <label className="grid gap-2 text-sm font-bold text-[#40516a]">Full name
                <span className="flex h-12 items-center gap-3 rounded-xl border border-[#dfe6ef] px-4">
                  <UserRound size={18} className="text-[#8391a3]" />
                  <input required name="name" className="min-w-0 flex-1 text-sm outline-none" placeholder="Enter name" />
                </span>
              </label>
            )}
            <label className="grid gap-2 text-sm font-bold text-[#40516a]">Email address
              <span className="flex h-12 items-center gap-3 rounded-xl border border-[#dfe6ef] px-4">
                <UserRound size={18} className="text-[#8391a3]" />
                <input required type="email" name="email" className="min-w-0 flex-1 text-sm outline-none" placeholder="you@email.com" />
              </span>
            </label>
            <label className="grid gap-2 text-sm font-bold text-[#40516a]">Password
              <span className="flex h-12 items-center gap-3 rounded-xl border border-[#dfe6ef] px-4">
                <LockKeyhole size={18} className="text-[#8391a3]" />
                <input required type={showPassword ? "text" : "password"} name="password" className="min-w-0 flex-1 text-sm outline-none" placeholder="Minimum 8 characters" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </span>
            </label>
            <button type="submit" className="mt-2 h-12 rounded-xl bg-[#1d66f5] text-sm font-black text-white">
              {registered ? "Create free account" : "Log in"}
            </button>
          </form>
          <button type="button" onClick={() => setRegistered(!registered)} className="mt-6 w-full text-center text-sm font-bold text-[#1d66f5]">
            {registered ? "Already have an account? Log in" : "New to Rao Trade? Create account"}
          </button>
        </div>
      </section>
    </main>
  );
}
