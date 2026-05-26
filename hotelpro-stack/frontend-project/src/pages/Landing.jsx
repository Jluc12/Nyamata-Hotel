import { Link } from "react-router-dom";
import { Hotel, ArrowRight, BedDouble, UtensilsCrossed, Presentation, Boxes, Users2, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "../components/ui.jsx";

const modules = [
  { icon: BedDouble, title: "Room Booking", desc: "Check-ins, nights, payments, printable guest bills." },
  { icon: UtensilsCrossed, title: "Restaurant", desc: "Live menu, cart, receipts, payment status." },
  { icon: Presentation, title: "Conference", desc: "Hall reservations with capacity and pricing." },
  { icon: Boxes, title: "Inventory", desc: "Stock IN/OUT movements with low-stock alerts." },
  { icon: Users2, title: "Payroll", desc: "Employee records, monthly payslips." },
];

const stats = [
  { v: "5", l: "Integrated modules" },
  { v: "24/7", l: "Real-time sync" },
  { v: "100%", l: "Per-user privacy" },
  { v: "0", l: "Paper forms" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-cream-50 text-teal-900">
      <header className="sticky top-0 z-30 border-b border-teal-800/10 bg-cream-50/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient shadow-gold">
              <Hotel className="h-5 w-5 text-teal-900" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold">HotelPro</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-teal-800/60">Rwanda · Kigali</div>
            </div>
          </Link>
          <nav className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-teal-800 hover:text-teal-900">Sign in</Link>
            <Button as={Link} to="/register" variant="teal" size="sm">Get started <ArrowRight className="h-4 w-4" /></Button>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-gold-gradient/20 px-4 py-1.5 text-xs font-semibold text-gold-600 ring-1 ring-gold-500/30">
          <Sparkles className="h-3.5 w-3.5" /> HotelPro Rwanda Ltd · Hospitality OS
        </span>
        <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] md:text-6xl">
          Run your hotel the way <span className="italic gold-text">Kigali deserves</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-teal-800/70 md:text-lg">
          One elegant system replaces every paper register — rooms, restaurant, conference halls, inventory and payroll, all live in real time.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button as={Link} to="/register" size="lg">Start free <ArrowRight className="h-4 w-4" /></Button>
          <Button as={Link} to="/login" variant="outline" size="lg">I already have an account</Button>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="rounded-2xl border border-teal-800/10 bg-white p-6 text-center shadow-soft">
              <div className="font-display text-3xl font-bold">{s.v}</div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-teal-800/60">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-10 text-center">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-gold-600">Modules</div>
          <h2 className="mt-2 font-display text-3xl font-semibold">Everything your front-desk needs</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <div key={m.title} className="group rounded-2xl border border-teal-800/10 bg-white p-6 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-teal-900 shadow-gold">
                <m.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">{m.title}</h3>
              <p className="mt-1 text-sm text-teal-800/70">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl bg-hero-gradient p-10 text-cream-50 shadow-elegant md:p-14">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-400">
                <ShieldCheck className="h-3.5 w-3.5" /> Per-user privacy
              </div>
              <h3 className="mt-3 font-display text-3xl font-semibold">Your data stays yours.</h3>
              <p className="mt-2 max-w-xl text-cream-50/80">Each account is fully isolated server-side. No mixing between hotels, branches, or staff.</p>
            </div>
            <Button as={Link} to="/register" size="lg">Create your workspace <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-teal-800/10 py-8 text-center text-xs text-teal-800/60">
        © {new Date().getFullYear()} HotelPro Rwanda Ltd · Built in Kigali
      </footer>
    </div>
  );
}
