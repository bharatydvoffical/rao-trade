"use client";

import { useState } from "react";
import { Ban, CheckCircle2, Search, Users } from "lucide-react";

const initialUsers = [
  { name: "Aarav Sharma", email: "aarav@example.com", kyc: "Pending" },
  { name: "Neha Rao", email: "neha@example.com", kyc: "Verified" },
  { name: "Karan Singh", email: "karan@example.com", kyc: "Pending" },
];

export default function AdminPage() {
  const [users, setUsers] = useState(initialUsers);
  const [query, setQuery] = useState("");
  const visible = users.filter((user) => `${user.name} ${user.email}`.toLowerCase().includes(query.toLowerCase()));

  function setKyc(email, value) {
    setUsers(users.map((user) => user.email === email ? { ...user, kyc: value } : user));
  }

  return (
    <main className="min-h-screen bg-[#f4f7fb] p-4 text-[#13233a] sm:p-8">
      <div className="mx-auto max-w-[1100px]">
        <div className="flex items-center justify-between"><div><p className="text-sm font-bold text-[#8794a5]">Rao Trade</p><h1 className="mt-1 text-3xl font-black">Admin console</h1></div><span className="rounded-full bg-[#edf4ff] px-4 py-2 text-sm font-black text-[#1d66f5]">Demo environment</span></div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[["Total users", "248"], ["Pending KYC", "12"], ["Demo orders", "1,406"]].map(([label, value]) => <div key={label} className="rounded-[20px] border border-[#e5eaf1] bg-white p-6"><p className="text-sm text-[#8794a5]">{label}</p><p className="mt-2 text-3xl font-black">{value}</p></div>)}
        </div>
        <section className="mt-6 rounded-[24px] border border-[#e5eaf1] bg-white p-5">
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-[#dfe6ef] px-4"><Search size={18} className="text-[#8794a5]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search users" className="h-12 min-w-0 flex-1 text-sm outline-none" /></div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-[.12em] text-[#8794a5]"><tr><th className="pb-4">User</th><th className="pb-4">KYC</th><th className="pb-4 text-right">Actions</th></tr></thead>
              <tbody>
                {visible.map((user) => <tr key={user.email} className="border-t border-[#edf1f6]"><td className="py-4"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#edf4ff]"><Users size={16} /></span><div><p className="font-bold">{user.name}</p><p className="text-xs text-[#8794a5]">{user.email}</p></div></div></td><td><span className={`rounded-full px-3 py-1 text-xs font-bold ${user.kyc === "Verified" ? "bg-[#def8ea] text-[#1c9c64]" : "bg-[#fff1d6] text-[#a56c00]"}`}>{user.kyc}</span></td><td><div className="flex justify-end gap-2"><button onClick={() => setKyc(user.email, "Verified")} title="Approve" className="grid h-9 w-9 place-items-center rounded-lg border border-[#dfe6ef] text-[#1c9c64]"><CheckCircle2 size={17} /></button><button onClick={() => setKyc(user.email, "Rejected")} title="Reject" className="grid h-9 w-9 place-items-center rounded-lg border border-[#dfe6ef] text-[#ff6b6b]"><Ban size={17} /></button></div></td></tr>)}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
