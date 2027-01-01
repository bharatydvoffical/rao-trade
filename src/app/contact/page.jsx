import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "../../lib/site-config";
import EnquiryForm from "../components/EnquiryForm";
import TradingNavbar from "../components/TradingNavbar";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "Contact GIYANSH GLOBAL SERVICE",
  description:
    "Contact GIYANSH GLOBAL SERVICE and enquire about RAO TRADE. Official contact details will be published when verified.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact GIYANSH GLOBAL SERVICE",
    description:
      "Business and RAO TRADE enquiries for GIYANSH GLOBAL SERVICE.",
    url: "/contact/",
  },
};

function ContactCard({ icon: Icon, title, value, href, note }) {
  return (
    <div className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#edf5f3] text-[#24645f]">
        <Icon size={19} />
      </span>
      <div className="min-w-0">
        <h2 className="text-sm font-bold text-[#14243b]">{title}</h2>
        {href ? (
          <a
            href={href}
            target={href?.startsWith("https://wa.me/") ? "_blank" : undefined}
            rel={
              href?.startsWith("https://wa.me/")
                ? "noopener noreferrer"
                : undefined
            }
            className="mt-1 block break-words text-sm font-semibold text-[#24645f] hover:underline"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-sm font-semibold text-slate-700">{value}</p>
        )}
        {note && <p className="mt-1.5 text-xs leading-5 text-slate-500">{note}</p>}
      </div>
    </div>
  );
}

export default function ContactPage() {
  const phoneHref = siteConfig.contact.phone
    ? `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`
    : undefined;
  const whatsappHref = siteConfig.contact.whatsapp
    ? `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`
    : undefined;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <TradingNavbar />
      <main>
        <header className="bg-[#101f37] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-10">
          <div className="mx-auto max-w-7xl">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-200">
              Contact & enquiries
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-.04em] sm:text-5xl">
              Let’s start with a conversation.
            </h1>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              Reach GIYANSH GLOBAL SERVICE for company or RAO TRADE enquiries.
              Official contact channels are shown once verified details are
              supplied.
            </p>
          </div>
        </header>
        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[.85fr_1.15fr] lg:gap-14 lg:px-10">
          <div>
            <h2 className="text-xl font-semibold text-[#14243b]">
              Business contact details
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Add the company’s official details in{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                src/lib/site-config.js
              </code>
              . No unverified email, phone number, WhatsApp number or address
              is published.
            </p>
            <div className="mt-6 grid gap-3">
              <ContactCard
                icon={Mail}
                title="Official business email"
                value={siteConfig.contact.email || "Not yet provided"}
                href={
                  siteConfig.contact.email
                    ? `mailto:${siteConfig.contact.email}`
                    : undefined
                }
              />
              <ContactCard
                icon={Phone}
                title="Business phone"
                value={siteConfig.contact.phone || "Not yet provided"}
                href={phoneHref}
              />
              <ContactCard
                icon={MessageCircle}
                title="WhatsApp enquiries"
                value={siteConfig.contact.whatsapp || "Not yet provided"}
                href={whatsappHref}
                note={
                  whatsappHref
                    ? "Opens WhatsApp in a new tab."
                    : "Add a verified WhatsApp number to enable this contact option."
                }
              />
              <ContactCard
                icon={MapPin}
                title="Business address"
                value={siteConfig.contact.address || "Not yet provided"}
                note="A map will be linked only after the address is verified."
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_40px_rgba(15,23,42,.05)] sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[.2em] text-emerald-800">
              Business enquiries
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#14243b]">
              How can we help?
            </h2>
            <p className="mb-6 mt-2 text-sm leading-6 text-slate-600">
              Share a little about your enquiry. The form will be enabled when
              an official business email is configured.
            </p>
            <EnquiryForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
