import { Link } from "react-router-dom";
import { Hotel } from "lucide-react";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between bg-hero-gradient p-12 text-cream-50">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient shadow-gold">
            <Hotel className="h-5 w-5 text-teal-900" />
          </div>
          <div className="leading-tight">
            <div className="font-display text-lg font-semibold">HotelPro</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-cream-50/60">Rwanda · Kigali</div>
          </div>
        </Link>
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
          <Link to="/" className="lg:hidden mb-8 flex items-center gap-2.5">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient shadow-gold">
              <Hotel className="h-5 w-5 text-teal-900" />
            </div>
            <div className="font-display text-lg font-semibold">HotelPro</div>
          </Link>
          <h1 className="font-display text-3xl font-semibold text-teal-900">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-teal-800/70">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-teal-800/70">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
