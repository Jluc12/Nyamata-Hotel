export const rwf = (n) => new Intl.NumberFormat("en-RW", { style: "currency", currency: "RWF", maximumFractionDigits: 0 }).format(Number(n || 0));
export const fmtDate = (d) => d ? new Date(d).toLocaleDateString() : "—";
