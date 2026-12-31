export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
            Contact Us
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            We&apos;d love to hear from you. Get in touch with us today.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">
              Rao Trade
            </h3>
            <div className="mt-5 grid gap-4">
              <div className="rounded-lg bg-slate-50 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500">Mobile</h4>
                <a href="tel:+917023830102" className="mt-1 block font-semibold text-slate-900 hover:text-blue-700">+91 7023830102</a>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500">Email</h4>
                <a href="mailto:info@raotrade.com" className="mt-1 block font-semibold text-slate-900 hover:text-blue-700">info@raotrade.com</a>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500">Working Hours</h4>
                <p className="mt-1 font-semibold text-slate-900">Monday – Friday · 8:00 AM – 6:00 PM</p>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">Send an Enquiry</h3>
            <form className="mt-5 space-y-4" action="mailto:info@raotrade.com" method="post" encType="text/plain">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                aria-label="Your Name"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                aria-label="Your Email"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Mobile Number"
                aria-label="Mobile Number"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600"
              />
              <textarea
                name="message"
                rows="5"
                placeholder="Your Message"
                aria-label="Your Message"
                required
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-blue-600"
              ></textarea>
              <button type="submit" className="w-full rounded-md bg-blue-600 py-3 text-sm font-bold text-white transition hover:bg-blue-700">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}