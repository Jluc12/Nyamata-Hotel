import { Loader2 } from "lucide-react";

export function Button({ as: As = "button", variant = "primary", size = "md", className = "", loading, children, ...p }) {
  const base = "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-smooth focus:outline-none focus:ring-2 focus:ring-gold-500/40 disabled:opacity-50 disabled:cursor-not-allowed";
  const sizes = { sm: "h-9 px-3 text-sm", md: "h-11 px-5 text-sm", lg: "h-12 px-7" };
  const variants = {
    primary: "bg-gold-gradient text-teal-900 shadow-gold hover:brightness-105",
    teal: "bg-teal-800 text-cream-50 hover:bg-teal-700 shadow-soft",
    outline: "border border-teal-800/20 bg-white text-teal-900 hover:bg-cream-100",
    "outline-light": "border border-cream-50/20 bg-transparent text-cream-50 hover:bg-cream-50/10",
    ghost: "text-teal-900 hover:bg-cream-100",
    danger: "bg-red-600 text-white hover:bg-red-500",
  };
  return (
    <As className={`${base} ${sizes[size]} ${variants[variant] || variants.primary} ${className}`} {...p}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" />} {children}
    </As>
  );
}

export function Input({ label, error, className = "", theme, ...p }) {
  const dark = theme === "dark";
  return (
    <label className="block">
      {label && <span className={`mb-1.5 block text-xs font-semibold uppercase tracking-wider ${dark ? "text-cream-50/60" : "text-teal-800/70"}`}>{label}</span>}
      <input {...p}
        className={`w-full h-11 rounded-xl border px-4 text-sm outline-none transition-smooth focus:ring-2 ${
          dark
            ? "border-cream-50/15 bg-teal-900/60 text-cream-50 placeholder-cream-50/30 focus:border-gold-500 focus:ring-gold-500/30 backdrop-blur-sm"
            : "border-teal-800/15 bg-white text-teal-900 placeholder-teal-800/40 focus:border-gold-500 focus:ring-gold-500/30"
        } ${className}`} />
      {error && <span className="mt-1 block text-xs text-red-400">{error}</span>}
    </label>
  );
}

export function Select({ label, children, className = "", ...p }) {
  return (
    <label className="block">
      {label && <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-teal-800/70">{label}</span>}
      <select {...p} className={`w-full h-11 rounded-xl border border-teal-800/15 bg-white px-3 text-sm text-teal-900 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 outline-none ${className}`}>
        {children}
      </select>
    </label>
  );
}

export function Card({ className = "", children }) {
  return <div className={`rounded-2xl border border-teal-800/10 bg-white shadow-soft ${className}`}>{children}</div>;
}

export function Badge({ tone = "muted", children }) {
  const tones = {
    muted: "bg-cream-100 text-teal-800",
    success: "bg-emerald-100 text-emerald-800",
    warning: "bg-amber-100 text-amber-800",
    danger: "bg-red-100 text-red-700",
    gold: "bg-gold-gradient text-teal-900",
  };
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tones[tone]}`}>{children}</span>;
}

export function Modal({ open, onClose, title, children, footer, wide }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={onClose}>
      <div className={`w-full ${wide ? "max-w-3xl" : "max-w-lg"} rounded-2xl bg-white shadow-elegant`} onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-teal-800/10 px-6 py-4">
          <h3 className="font-display text-lg font-semibold text-teal-900">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-1 text-teal-800/60 hover:bg-cream-100 hover:text-teal-900">✕</button>
        </div>
        <div className="px-6 py-5 max-h-[70vh] overflow-y-auto">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-teal-800/10 px-6 py-4">{footer}</div>}
      </div>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, hint }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-teal-800/20 bg-white/50 p-12 text-center">
      {Icon && <div className="mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-gold-gradient text-teal-900"><Icon className="h-6 w-6" /></div>}
      <div className="font-display text-lg font-semibold text-teal-900">{title}</div>
      {hint && <div className="mt-1 max-w-sm text-sm text-teal-800/60">{hint}</div>}
    </div>
  );
}
