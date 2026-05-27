import { Link } from "react-router-dom";
import { Hotel, Home, Sparkles } from "lucide-react";
import StarsBackground from "./StarsBackground.jsx";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="relative min-h-screen bg-teal-950 overflow-hidden">
      <StarsBackground density={1} speed={0.6} />

      <div className="relative z-10 grid min-h-screen grid-cols-1 lg:grid-cols-2">
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-teal-900/60 to-teal-950/60 backdrop-blur-sm p-12 text-cream-50 border-r border-cream-50/10">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient shadow-gold">
                <Hotel className="h-5 w-5 text-teal-950" />
              </div>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold">HotelPro</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-cream-50/50">Rwanda · Kigali</div>
              </div>
            </Link>
            <Link to="/" className="grid h-9 w-9 place-items-center rounded-full bg-cream-50/10 text-cream-50 hover:bg-cream-50/20 transition-smooth" title="Home">
              <Home className="h-4 w-4" />
            </Link>
          </div>
          <div className="fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-gold-gradient/15 px-3 py-1 text-[10px] font-semibold text-gold-400 ring-1 ring-gold-500/30 mb-4 shimmer">
              <Sparkles className="h-3 w-3" /> HotelPro Rwanda
            </div>
            <h2 className="font-display text-4xl font-semibold leading-tight">
              Hospitality, <span className="italic gold-text">refined.</span>
            </h2>
            <p className="mt-3 max-w-md text-cream-50/60">
              Rooms, restaurant, conference halls, inventory and payroll — one unified workspace, real-time, per-user secure.
            </p>
          </div>
          <div className="fade-in-up-d2 text-xs text-cream-50/40">© {new Date().getFullYear()} HotelPro Rwanda Ltd</div>
        </div>
        <div className="flex items-center justify-center bg-teal-900/30 backdrop-blur-sm px-6 py-12">
          <div className="w-full max-w-md scale-in">
            <div className="flex items-center justify-between lg:hidden mb-8">
              <Link to="/" className="flex items-center gap-2.5">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient shadow-gold">
                  <Hotel className="h-5 w-5 text-teal-950" />
                </div>
                <div className="font-display text-lg font-semibold text-cream-50">HotelPro</div>
              </Link>
              <Link to="/" className="grid h-9 w-9 place-items-center rounded-full border border-cream-50/20 text-cream-50/70 hover:text-cream-50 transition-smooth" title="Home">
                <Home className="h-4 w-4" />
              </Link>
            </div>
            <h1 className="font-display text-3xl font-semibold text-cream-50 fade-in-up">{title}</h1>
            {subtitle && <p className="mt-2 text-sm text-cream-50/60 fade-in-up-d1">{subtitle}</p>}
            <div className="mt-8 fade-in-up-d2">{children}</div>
            {footer && <div className="mt-6 text-center text-sm text-cream-50/60 fade-in-up-d3">{footer}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
