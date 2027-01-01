import Link from "next/link";
import {
  ArrowLeft,
  Database,
  FileText,
  LockKeyhole,
  Newspaper,
  Users,
} from "lucide-react";

export const metadata = {
  title: "Admin Services Status",
  description:
    "Status of RAO TRADE administration services. User and content management are not enabled.",
  robots: {
    index: false,
    follow: false,
  },
};

const adminServices = [
  {
    icon: Users,
    title: "User and access management",
    detail: "Unavailable until a secure identity provider and role checks are configured.",
  },
  {
    icon: Database,
    title: "Market data providers",
    detail: "No provider is configured. API credentials must remain server-side.",
  },
  {
    icon: Newspaper,
    title: "News and educational content",
    detail: "No CMS or publishing backend is connected.",
  },
  {
    icon: FileText,
    title: "Support enquiries",
    detail: "No enquiry-management backend is connected.",
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#080d17] px-5 py-12 text-white sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={16} /> Back to RAO TRADE
        </Link>
        <div className="mt-9 flex flex-wrap items-start justify-between gap-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-emerald-300">
              GIYANSH GLOBAL SERVICE · RAO TRADE
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Administration services
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
              This is a setup-status page, not an authenticated admin console.
              No customer records, credentials or fictitious user statistics
              are displayed.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/[.06] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-amber-200">
            <LockKeyhole size={13} /> Not enabled
          </span>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {adminServices.map(({ icon: Icon, title, detail }) => (
            <article
              key={title}
              className="rounded-2xl border border-white/[.08] bg-[#0d1522] p-5 sm:p-6"
            >
              <Icon size={20} className="text-emerald-300" />
              <h2 className="mt-4 text-sm font-bold">{title}</h2>
              <p className="mt-2 text-xs leading-5 text-slate-500">{detail}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 rounded-xl border border-white/[.08] bg-white/[.025] p-4 text-xs leading-5 text-slate-400">
          Enable admin functions only after server-side authentication,
          authorisation, audit logging and persistent storage are implemented
          and reviewed.
        </p>
      </div>
    </main>
  );
}
