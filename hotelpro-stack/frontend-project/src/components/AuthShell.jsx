import { Link } from "react-router-dom";
import { Hotel, Home } from "lucide-react";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-hero-gradient p-12 text-cream-50">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient shadow-gold">
              <Hotel className="h-5 w-5 text-teal-900" />
            </div>
            <div className="leading-tight">
              <div className="font-display text-lg font-semibold">HotelPro</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-cream-50/60">Rwanda · Kigali</div>
            </div>
          </Link>
          <Link to="/" className="grid h-9 w-9 place-items-center rounded-full bg-cream-50/10 text-cream-50 hover:bg-cream-50/20 transition-smooth" title="Home">
            <Home className="h-4 w-4" />
          </Link>
        </div>
        <div>
          <h2 className="font-display text-4xl font-semibold leading-tight">
            Hospitality, <span className="italic gold-text">refined.</span>
          </h2>
          <p className="mt-3 max-w-md text-cream-50/75">
            Rooms, restaurant, conference halls, inventory and payroll — one unified workspace, real-time, per-user secure.
          </p>
        </div>
        <div className="text-xs text-cream-50/50">© {new Date().getFullYear()} HotelPro Rwanda Ltd</div>
      </div>
      <div className="flex items-center justify-center bg-cream-50 px-6 py-12">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between lg:hidden mb-8">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient shadow-gold">
                <Hotel className="h-5 w-5 text-teal-900" />
              </div>
              <div className="font-display text-lg font-semibold">HotelPro</div>
            </Link>
            <Link to="/" className="grid h-9 w-9 place-items-center rounded-full border border-teal-800/15 bg-white text-teal-800 hover:text-teal-900 transition-smooth" title="Home">
              <Home className="h-4 w-4" />
            </Link>
          </div>
          <h1 className="font-display text-3xl font-semibold text-teal-900">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-teal-800/70">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-teal-800/70">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
