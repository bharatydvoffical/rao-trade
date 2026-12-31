import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 text-sm text-slate-600 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <h2 className="font-bold tracking-wide text-slate-900">RAO TRADE</h2>
          <p className="mt-1">Empowering Careers. Building Futures.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
          <a href="tel:+917023830102" className="flex items-center gap-2 hover:text-blue-700">
            <Phone size={16} /> +91 7023830102
          </a>
          <a href="mailto:info@raotrade.com" className="flex items-center gap-2 hover:text-blue-700">
            <Mail size={16} /> info@raotrade.com
          </a>
          <span className="flex items-center gap-2">
            <MapPin size={16} /> India
          </span>
        </div>
        <p className="text-xs text-slate-500 md:text-right">
          © {new Date().getFullYear()} RAO TRADE. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}