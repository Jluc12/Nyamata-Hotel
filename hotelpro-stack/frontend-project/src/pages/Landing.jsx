import { Link } from "react-router-dom";
import { Hotel, ArrowRight, BedDouble, UtensilsCrossed, Presentation, Boxes, Users2, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "../components/ui.jsx";
import StarsBackground from "../components/StarsBackground.jsx";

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
    <div className="relative min-h-screen bg-teal-950 text-cream-50 overflow-hidden">
      <StarsBackground density={1.2} speed={0.8} />

      <header className="fade-in-up relative z-10 border-b border-cream-50/10 bg-teal-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient shadow-gold glow-pulse">
              <Hotel className="h-5 w-5 text-teal-950" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold text-cream-50">HotelPro</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-cream-50/50">Rwanda · Kigali</div>
            </div>
          </Link>
          <nav className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-medium text-cream-50/70 hover:text-cream-50 transition-smooth">Sign in</Link>
            <Button as={Link} to="/register" variant="teal" size="sm" className="shadow-lg shadow-gold-500/20">Get started <ArrowRight className="h-4 w-4" /></Button>
          </nav>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-6xl px-6 py-20 text-center">
        <div className="fade-in-up-d1 inline-flex items-center gap-2 rounded-full bg-gold-gradient/15 px-4 py-1.5 text-xs font-semibold text-gold-400 ring-1 ring-gold-500/30 shimmer">
          <Sparkles className="h-3.5 w-3.5" /> HotelPro Rwanda Ltd · Hospitality OS
        </div>
        <h1 className="fade-in-up-d2 mt-6 font-display text-5xl font-bold leading-[1.05] md:text-6xl">
          Run your hotel the way <span className="italic gold-text">Kigali deserves</span>
        </h1>
        <p className="fade-in-up-d3 mx-auto mt-5 max-w-2xl text-base text-cream-50/60 md:text-lg">
          One elegant system replaces every paper register — rooms, restaurant, conference halls, inventory and payroll, all live in real time.
        </p>
        <div className="fade-in-up-d4 mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button as={Link} to="/register" size="lg" className="shadow-xl shadow-gold-500/30 glow-pulse">Start free <ArrowRight className="h-4 w-4" /></Button>
          <Button as={Link} to="/login" variant="outline" size="lg" className="border-cream-50/20 text-cream-50 hover:bg-cream-50/10">I already have an account</Button>
        </div>

        <div className="fade-in-up-d5 mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="rounded-2xl border border-cream-50/10 bg-teal-900/40 p-6 text-center shadow-soft backdrop-blur-sm hover:bg-teal-900/60 transition-smooth">
              <div className="font-display text-3xl font-bold gold-text">{s.v}</div>
              <div className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-cream-50/50">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-20">
        <div className="fade-in-up-d3 mb-10 text-center">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-gold-500">Modules</div>
          <h2 className="mt-2 font-display text-3xl font-semibold text-cream-50">Everything your front-desk needs</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m, i) => (
            <div key={m.title} className={`fade-in-up-d${Math.min(i + 3, 8)} group rounded-2xl border border-cream-50/10 bg-teal-900/30 p-6 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant hover:bg-teal-900/50 backdrop-blur-sm`}>
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-teal-950 shadow-gold float">
                <m.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-cream-50">{m.title}</h3>
              <p className="mt-1 text-sm text-cream-50/60">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <div className="scale-in rounded-3xl bg-gradient-to-br from-teal-900/80 to-teal-950/80 p-10 shadow-elegant backdrop-blur-sm border border-cream-50/10 md:p-14">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-400">
                <ShieldCheck className="h-3.5 w-3.5" /> Per-user privacy
              </div>
              <h3 className="mt-3 font-display text-3xl font-semibold text-cream-50">Your data stays yours.</h3>
              <p className="mt-2 max-w-xl text-cream-50/70">Each account is fully isolated server-side. No mixing between hotels, branches, or staff.</p>
            </div>
            <Button as={Link} to="/register" size="lg" className="shadow-xl shadow-gold-500/20">Create your workspace <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-cream-50/10 py-8 text-center text-xs text-cream-50/50">
        © {new Date().getFullYear()} HotelPro Rwanda Ltd · Built in Kigali
      </footer>
    </div>
  );
}
