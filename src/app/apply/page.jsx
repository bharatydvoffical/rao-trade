import Link from "next/link";

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="mb-6 inline-flex text-sm font-bold text-blue-700"
        >
          &lsaquo; Back to Website
        </Link>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
          <h1 className="text-3xl font-bold text-slate-950">
            Join Rao Trade
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Submit your details and the Rao Trade team will contact you.
          </p>

          <form
            action="mailto:info@raotrade.com"
            method="post"
            encType="text/plain"
            className="mt-8 grid gap-5 sm:grid-cols-2"
          >
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Full Name
              <input
                type="text"
                name="name"
                required
                className="h-12 rounded-lg border border-slate-300 px-4 font-normal outline-none focus:border-blue-600"
                placeholder="Enter your name"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Mobile Number
              <input
                type="tel"
                name="phone"
                required
                className="h-12 rounded-lg border border-slate-300 px-4 font-normal outline-none focus:border-blue-600"
                placeholder="Enter mobile number"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Email Address
              <input
                type="email"
                name="email"
                className="h-12 rounded-lg border border-slate-300 px-4 font-normal outline-none focus:border-blue-600"
                placeholder="Enter email address"
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-slate-700">
              Highest Qualification
              <select
                name="qualification"
                className="h-12 rounded-lg border border-slate-300 px-4 font-normal outline-none focus:border-blue-600"
              >
                <option>12th Pass</option>
                <option>Graduate</option>
                <option>Final Year Student</option>
                <option>Fresher</option>
              </select>
            </label>
            <button
              type="submit"
              className="h-12 rounded-lg bg-blue-700 text-sm font-bold text-white sm:col-span-2"
            >
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}