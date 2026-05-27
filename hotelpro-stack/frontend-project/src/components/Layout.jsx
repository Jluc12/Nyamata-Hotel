import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useState, useMemo, useEffect, useCallback } from "react";
import { Hotel, LayoutDashboard, BedDouble, UtensilsCrossed, Presentation, Boxes, Users2, UserCircle, LogOut, Menu, X, ChevronRight, Sparkles, Bell, CheckCheck, CalendarCheck, ShoppingCart, ArrowDownCircle, Wallet } from "lucide-react";
import { useAuth } from "../lib/auth.jsx";
import api from "../lib/api.js";

const nav = [
  { to: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/app/rooms", label: "Room Booking", icon: BedDouble },
  { to: "/app/restaurant", label: "Restaurant", icon: UtensilsCrossed },
  { to: "/app/conference", label: "Conference", icon: Presentation },
  { to: "/app/inventory", label: "Inventory", icon: Boxes },
  { to: "/app/payroll", label: "Payroll", icon: Users2 },
];

const typeIcons = { booking: CalendarCheck, order: ShoppingCart, stock: ArrowDownCircle, payroll: Wallet };

export default function Layout() {
  const { user, logout } = useAuth();
  const navTo = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifs, setNotifs] = useState([]);
  const [unread, setUnread] = useState(0);

  const current = nav.find((n) => pathname.startsWith(n.to));
  const initials = useMemo(() => (user?.fullName || user?.email || "U").split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase(), [user]);

  const loadNotifs = useCallback(() => {
    api.get("/notifications").then(({ data }) => { setNotifs(data.notifications); setUnread(data.unread); }).catch(() => {});
  }, []);

  useEffect(() => { loadNotifs(); const t = setInterval(loadNotifs, 30000); return () => clearInterval(t); }, [loadNotifs]);

  const markRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    loadNotifs();
  };

  const markAllRead = async () => {
    await api.put("/notifications/read-all");
    loadNotifs();
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 transform bg-teal-900 text-cream-50 transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-6 py-6">
            <Link to="/app/dashboard" className="flex items-center gap-2.5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold-gradient shadow-gold">
                <Hotel className="h-5 w-5 text-teal-900" />
              </div>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold">HotelPro</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-cream-50/60">Rwanda · Kigali</div>
              </div>
            </Link>
            <button className="lg:hidden text-cream-50/70" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
          </div>
          <nav className="flex-1 space-y-1 px-3">
            <div className="px-3 pt-2 pb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-cream-50/50">Workspace</div>
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-smooth ${
                    isActive ? "bg-gold-gradient text-teal-900 shadow-gold" : "text-cream-50/80 hover:bg-teal-800 hover:text-cream-50"
                  }`}>
                {({ isActive }) => (<>
                  <item.icon className="h-4 w-4" />
                  <span className="flex-1">{item.label}</span>
                  {isActive && <ChevronRight className="h-3.5 w-3.5" />}
                </>)}
              </NavLink>
            ))}
          </nav>
          <div className="m-3 rounded-xl border border-cream-50/10 bg-teal-800/60 p-4">
            <Link to="/app/profile" className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gold-gradient text-sm font-semibold text-teal-900">{initials}</div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">{user?.fullName || user?.email}</div>
                <div className="truncate text-xs text-cream-50/60">{user?.position || "Member"}</div>
              </div>
            </Link>
            <button onClick={() => { logout(); navTo("/login"); }} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-md border border-cream-50/15 bg-teal-800 px-3 py-2 text-xs font-medium hover:bg-teal-700 transition-smooth">
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-teal-800/10 bg-cream-50/80 backdrop-blur">
          <div className="flex h-16 items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <button className="lg:hidden" onClick={() => setOpen(true)}><Menu className="h-5 w-5" /></button>
              <div>
                <div className="text-[11px] uppercase tracking-widest text-teal-800/60">HotelPro · {user?.branch || "Kigali"}</div>
                <h1 className="font-display text-lg font-semibold leading-tight">{current?.label ?? "Workspace"}</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 rounded-full border border-teal-800/15 bg-white px-3 py-1.5 text-xs text-teal-800/70">
                <Sparkles className="h-3.5 w-3.5 text-gold-500" />
                <span>{new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "short" })}</span>
              </div>
              <div className="relative">
                <button onClick={() => setNotifOpen((v) => !v)} className="grid h-9 w-9 place-items-center rounded-full border border-teal-800/15 bg-white text-teal-800/70 hover:text-teal-900 relative">
                  <Bell className="h-4 w-4" />
                  {unread > 0 && <span className="absolute -top-0.5 -right-0.5 grid h-4 min-w-[16px] place-items-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white leading-none">{unread}</span>}
                </button>
                {notifOpen && (
                  <div className="absolute right-0 top-11 z-50 w-80 rounded-2xl border border-teal-800/10 bg-white shadow-elegant">
                    <div className="flex items-center justify-between border-b border-teal-800/10 px-4 py-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-teal-800/70">Notifications</span>
                      {unread > 0 && <button onClick={markAllRead} className="flex items-center gap-1 text-xs font-semibold text-gold-600 hover:text-gold-700"><CheckCheck className="h-3 w-3" /> Mark all read</button>}
                    </div>
                    <div className="max-h-72 overflow-y-auto">
                      {notifs.length === 0 ? (
                        <div className="px-4 py-8 text-center text-sm text-teal-800/60">No notifications yet</div>
                      ) : notifs.map((n) => {
                        const TypeIcon = typeIcons[n.type] || Bell;
                        return (
                          <button key={n._id} onClick={() => { if (!n.read) markRead(n._id); if (n.link) navTo(n.link); setNotifOpen(false); }}
                            className={`flex w-full items-start gap-3 px-4 py-3 text-left text-sm transition-smooth hover:bg-cream-50 ${!n.read ? "bg-cream-50/80" : ""}`}>
                            <div className={`mt-0.5 grid h-7 w-7 place-items-center rounded-lg ${!n.read ? "bg-gold-gradient text-teal-900" : "bg-cream-100 text-teal-800/60"}`}>
                              <TypeIcon className="h-3.5 w-3.5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className={`truncate ${!n.read ? "font-semibold" : ""}`}>{n.title}</div>
                              {n.message && <div className="truncate text-xs text-teal-800/60">{n.message}</div>}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
              <Link to="/app/profile" className="grid h-9 w-9 place-items-center rounded-full bg-teal-800 text-sm font-semibold text-cream-50"><UserCircle className="h-4 w-4" /></Link>
            </div>
          </div>
        </header>
        {notifOpen && <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />}
        <main className="p-6 lg:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
