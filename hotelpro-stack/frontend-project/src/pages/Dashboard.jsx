import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BedDouble, UtensilsCrossed, Presentation, Boxes, Users2, TrendingUp, AlertTriangle, ArrowRight } from "lucide-react";
import api from "../lib/api.js";
import { Card, Badge } from "../components/ui.jsx";
import { rwf } from "../lib/format.js";
import { useAuth } from "../lib/auth.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [s, setS] = useState(null);
  useEffect(() => { api.get("/dashboard").then(({ data }) => setS(data)).catch(() => {}); }, []);

  const tiles = s ? [
    { to: "/app/rooms", icon: BedDouble, label: "Rooms", v: `${s.rooms.occupied}/${s.rooms.total}`, hint: `${s.rooms.available} available`, tone: "gold" },
    { to: "/app/restaurant", icon: UtensilsCrossed, label: "Restaurant", v: s.restaurant.count, hint: rwf(s.restaurant.revenue), tone: "muted" },
    { to: "/app/conference", icon: Presentation, label: "Conference", v: s.conference.count, hint: rwf(s.conference.revenue), tone: "muted" },
    { to: "/app/inventory", icon: Boxes, label: "Inventory", v: s.inventory.items, hint: `${s.inventory.lowStock} low`, tone: s.inventory.lowStock ? "warning" : "muted" },
    { to: "/app/payroll", icon: Users2, label: "Employees", v: s.employees, hint: "Payroll ready", tone: "muted" },
  ] : [];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-hero-gradient p-8 text-cream-50 shadow-elegant md:p-10">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest text-gold-400">Welcome back</div>
            <h2 className="mt-2 font-display text-3xl font-semibold md:text-4xl">
              Hello, <span className="italic gold-text">{(user?.fullName || "there").split(" ")[0]}</span>
            </h2>
            <p className="mt-1 text-sm text-cream-50/75">Here's a snapshot of your hotel this moment.</p>
          </div>
          <div className="rounded-2xl bg-teal-800/40 px-6 py-4 backdrop-blur">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-cream-50/60">
              <TrendingUp className="h-3.5 w-3.5 text-gold-400" /> Total revenue (paid)
            </div>
            <div className="font-display text-3xl font-bold gold-text">{s ? rwf(s.totalRevenue) : "—"}</div>
          </div>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {tiles.map((t) => (
          <Link key={t.to} to={t.to}>
            <Card className="group h-full p-5 transition-smooth hover:-translate-y-1 hover:shadow-elegant">
              <div className="flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gold-gradient text-teal-900 shadow-gold">
                  <t.icon className="h-5 w-5" />
                </div>
                <Badge tone={t.tone}>{t.hint}</Badge>
              </div>
              <div className="mt-4 font-display text-3xl font-bold">{t.v}</div>
              <div className="mt-1 flex items-center justify-between text-xs font-semibold uppercase tracking-widest text-teal-800/60">
                <span>{t.label}</span>
                <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-smooth group-hover:opacity-100" />
              </div>
            </Card>
          </Link>
        ))}
      </section>

      {s && (
        <section className="grid gap-5 lg:grid-cols-3">
          <Card className="p-6 lg:col-span-2">
            <h3 className="font-display text-lg font-semibold">Revenue mix</h3>
            <p className="text-xs text-teal-800/60">Paid amounts across modules</p>
            <div className="mt-5 space-y-3">
              {[
                { l: "Rooms", v: s.roomBookings.revenue },
                { l: "Restaurant", v: s.restaurant.revenue },
                { l: "Conference", v: s.conference.revenue },
              ].map((r) => {
                const max = Math.max(s.roomBookings.revenue, s.restaurant.revenue, s.conference.revenue, 1);
                const pct = (r.v / max) * 100;
                return (
                  <div key={r.l}>
                    <div className="flex justify-between text-xs"><span className="font-semibold text-teal-800">{r.l}</span><span className="text-teal-800/70">{rwf(r.v)}</span></div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-cream-100">
                      <div className="h-full bg-gold-gradient" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="font-display text-lg font-semibold">Pending</h3>
            <p className="text-xs text-teal-800/60">Unpaid balances & alerts</p>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between rounded-xl bg-cream-100 px-4 py-3">
                <span className="text-teal-800">Room balances</span>
                <span className="font-semibold">{rwf(s.roomBookings.pending)}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-cream-100 px-4 py-3">
                <span className="flex items-center gap-2 text-teal-800"><AlertTriangle className="h-4 w-4 text-amber-600" /> Low-stock items</span>
                <span className="font-semibold">{s.inventory.lowStock}</span>
              </div>
            </div>
          </Card>
        </section>
      )}
    </div>
  );
}
