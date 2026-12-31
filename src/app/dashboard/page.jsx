"use client";

import Link from "next/link";
import { useState } from "react";
import { useEffect } from "react";
import { Bell, BookOpen, Clock3, LayoutDashboard, LogOut, Settings, ShieldCheck, UserRound, WalletCards } from "lucide-react";

const assets = [
  { name: "EUR / USD", price: "1.1742", change: "+0.11%" },
  { name: "NIFTY 50", price: "24,188.65", change: "+0.42%" },
  { name: "GOLD", price: "72,485", change: "-0.08%" },
];

export default function DashboardPage() {
  const [tab, setTab] = useState("Trade");
  const [balance, setBalance] = useState(10000);
  const [kyc, setKyc] = useState("Not submitted");
  const [alertOn, setAlertOn] = useState(true);
  const [tradeMessage, setTradeMessage] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((response) => {
        if (!response.ok) window.location.href = "/login";
      })
      .catch(() => { window.location.href = "/login"; });
  }, []);

  function placeTrade(direction) {
    setTradeMessage(`${direction} practice order placed — demo balance unchanged`);
  }

  return (
    <main className="min-h-screen bg-[#f4f7fb] text-[#13233a]">
      <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between border-b border-[#e5eaf1] bg-white px-4 lg:px-7">
        <Link href="/" className="flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#1d66f5] text-sm font-black text-white">RT</span><strong>RAO TRADE</strong></Link>
        <div className="flex items-center gap-2">
          <button onClick={() => setAlertOn(!alertOn)} className="relative grid h-10 w-10 place-items-center rounded-full border border-[#e5eaf1]"><Bell size={18} /><span className={`absolute right-2 top-2 h-2 w-2 rounded-full ${alertOn ? "bg-[#ff6b6b]" : "bg-[#b9c2cf]"}`} /></button>
          <Link href="/login" className="flex h-10 items-center gap-2 rounded-full border border-[#e5eaf1] px-3 text-sm font-bold"><UserRound size={16} /> Account</Link>
        </div>
      </header>

      <div className="grid min-h-[calc(100vh-72px)] lg:grid-cols-[210px_1fr]">
        <aside className="hidden border-r border-[#e5eaf1] bg-white p-4 lg:block">
          <nav className="grid gap-1">
            {[["Trade", LayoutDashboard], ["Portfolio", WalletCards], ["Payments", WalletCards], ["History", Clock3], ["Learn", BookOpen], ["KYC", ShieldCheck], ["Settings", Settings]].map(([label, Icon]) => (
              <button key={label} onClick={() => setTab(label)} className={`flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-bold ${tab === label ? "bg-[#edf4ff] text-[#1d66f5]" : "text-[#66758a]"}`}><Icon size={18} />{label}</button>
            ))}
          </nav>
          <Link href="/" className="absolute bottom-5 flex h-11 items-center gap-3 px-3 text-sm font-bold text-[#66758a]"><LogOut size={18} /> Exit</Link>
        </aside>

        <section className="p-4 sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="text-sm font-bold text-[#7d8b9d]">Practice account</p><h1 className="mt-1 text-3xl font-black">{tab}</h1></div>
            <button onClick={() => setBalance(balance + 1000)} className="h-11 rounded-xl bg-[#1d66f5] px-5 text-sm font-black text-white">Add ₹1,000 demo funds</button>
          </div>

          {tab === "Trade" && (
            <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
              <div className="rounded-[24px] border border-[#e5eaf1] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf1f6] pb-4">
                  <div><p className="text-xs font-bold text-[#8794a5]">EUR / USD</p><h2 className="mt-1 text-2xl font-black">1.1742</h2></div>
                  <span className="rounded-full bg-[#def8ea] px-3 py-1.5 text-xs font-black text-[#1c9c64]">+0.11%</span>
                </div>
                <div className="mt-5 flex h-[320px] items-end gap-2 rounded-2xl bg-[#f8fbff] p-5">
                  {[42,58,48,72,64,84,76,96,88,112,102,126,116,142,134,158].map((height, index) => (
                    <div key={index} className="flex-1 rounded-t-sm bg-[#1d66f5]" style={{ height: `${height}px`, opacity: 0.28 + (index % 5) * 0.14 }} />
                  ))}
                </div>
                {tradeMessage && <p className="mt-4 rounded-xl bg-[#edf4ff] px-4 py-3 text-sm font-bold text-[#1d66f5]">{tradeMessage}</p>}
              </div>
              <div className="grid content-start gap-4 rounded-[24px] border border-[#e5eaf1] bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#8794a5]">Demo order</p>
                <div className="rounded-xl bg-[#f7f9fc] p-4"><p className="text-xs text-[#8794a5]">Available balance</p><p className="mt-1 text-xl font-black">₹{balance.toLocaleString("en-IN")}.00</p></div>
                <label className="grid gap-2 text-sm font-bold">Amount<input type="number" defaultValue="500" className="h-11 rounded-xl border border-[#dfe6ef] px-3" /></label>
                <button onClick={() => placeTrade("BUY")} className="h-12 rounded-xl bg-[#20b486] text-sm font-black text-white">Practice buy</button>
                <button onClick={() => placeTrade("SELL")} className="h-12 rounded-xl bg-[#ff6b6b] text-sm font-black text-white">Practice sell</button>
              </div>
            </div>
          )}

          {tab === "Portfolio" && (
            <div className="grid gap-4 md:grid-cols-3">
              {[["Demo balance", `₹${balance.toLocaleString("en-IN")}.00`], ["Open trades", "0"], ["Realized P&L", "₹0.00"]].map(([label, value]) => (
                <div key={label} className="rounded-[20px] border border-[#e5eaf1] bg-white p-6"><p className="text-sm text-[#8794a5]">{label}</p><p className="mt-3 text-2xl font-black">{value}</p></div>
              ))}
            </div>
          )}

          {tab === "Learn" && (
            <div className="grid gap-4 md:grid-cols-3">
              {[["Market Basics", "4 lessons"], ["Technical Analysis", "8 lessons"], ["Risk Management", "6 lessons"]].map(([title, count], index) => (
                <article key={title} className="rounded-[20px] border border-[#e5eaf1] bg-white p-6"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#edf4ff] text-sm font-black text-[#1d66f5]">{index + 1}</span><h2 className="mt-5 font-black">{title}</h2><p className="mt-2 text-sm text-[#8794a5]">{count}</p></article>
              ))}
            </div>
          )}

          {tab === "KYC" && (
            <div className="max-w-[620px] rounded-[24px] border border-[#e5eaf1] bg-white p-6">
              <p className="text-sm text-[#8794a5]">Demo verification status</p><h2 className="mt-2 text-xl font-black">{kyc}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <input placeholder="PAN / ID number" className="h-12 rounded-xl border border-[#dfe6ef] px-4" />
                <input type="file" accept="image/*,.pdf" className="h-12 rounded-xl border border-[#dfe6ef] p-2 text-sm" />
              </div>
              <button onClick={() => setKyc("Submitted — demo review")} className="mt-5 h-12 rounded-xl bg-[#1d66f5] px-6 text-sm font-black text-white">Submit demo KYC</button>
            </div>
          )}

          {tab === "Payments" && (
            <div className="grid gap-5 lg:grid-cols-2">
              <div className="rounded-[24px] border border-[#e5eaf1] bg-white p-6">
                <h2 className="text-xl font-black">Add demo funds</h2>
                <p className="mt-2 text-sm text-[#8794a5]">No real payment is processed.</p>
                <label className="mt-6 grid gap-2 text-sm font-bold">Amount
                  <input type="number" defaultValue="1000" className="h-12 rounded-xl border border-[#dfe6ef] px-4" />
                </label>
                <button onClick={() => setBalance(balance + 1000)} className="mt-4 h-12 w-full rounded-xl bg-[#1d66f5] text-sm font-black text-white">Add demo funds</button>
              </div>
              <div className="rounded-[24px] border border-[#e5eaf1] bg-white p-6">
                <h2 className="text-xl font-black">Demo withdrawal</h2>
                <p className="mt-2 text-sm text-[#8794a5]">Submit a simulated withdrawal request.</p>
                <label className="mt-6 grid gap-2 text-sm font-bold">Amount
                  <input type="number" defaultValue="500" className="h-12 rounded-xl border border-[#dfe6ef] px-4" />
                </label>
                <button className="mt-4 h-12 w-full rounded-xl border border-[#dfe6ef] text-sm font-black text-[#1d66f5]">Request demo withdrawal</button>
              </div>
            </div>
          )}

          {tab === "History" && (
            <div className="overflow-hidden rounded-[24px] border border-[#e5eaf1] bg-white">
              <div className="grid grid-cols-[1fr_1fr_1fr] border-b border-[#edf1f6] px-5 py-4 text-xs font-black uppercase tracking-[.12em] text-[#8794a5]"><span>Asset</span><span>Action</span><span>Status</span></div>
              {[
                ["EUR / USD", "Practice buy", "Completed"],
                ["NIFTY 50", "Practice sell", "Completed"],
              ].map((row) => (
                <div key={row[0]} className="grid grid-cols-[1fr_1fr_1fr] border-b border-[#edf1f6] px-5 py-5 text-sm last:border-0"><strong>{row[0]}</strong><span>{row[1]}</span><span className="font-bold text-[#1c9c64]">{row[2]}</span></div>
              ))}
            </div>
          )}

          {tab === "Settings" && (
            <div className="max-w-[620px] rounded-[24px] border border-[#e5eaf1] bg-white p-6">
              <div className="flex items-center justify-between"><div><h2 className="font-black">Market alerts</h2><p className="mt-1 text-sm text-[#8794a5]">Receive in-app demo notifications</p></div><button onClick={() => setAlertOn(!alertOn)} className={`h-7 w-12 rounded-full p-1 ${alertOn ? "bg-[#1d66f5]" : "bg-[#ccd4df]"}`}><span className={`block h-5 w-5 rounded-full bg-white transition ${alertOn ? "translate-x-5" : ""}`} /></button></div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
