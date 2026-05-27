import { useEffect, useState, useMemo } from "react";
import { Plus, Pencil, Trash2, Search, Printer } from "lucide-react";
import toast from "react-hot-toast";
import api from "../lib/api.js";
import { Button, Card, Input, Modal, Badge, EmptyState } from "./ui.jsx";
import { validateForm, formatPhone } from "../lib/validate.js";

export default function ResourcePage({
  title, subtitle, icon, endpoint, columns, fields, defaultValue = {},
  searchKeys = [], renderRow, badge, onPrint, validationRules,
}) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(defaultValue);
  const [errs, setErrs] = useState({});
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    api.get(endpoint).then(({ data }) => setRows(data)).catch(() => toast.error("Failed to load")).finally(() => setLoading(false));
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, []);

  const filtered = useMemo(() => q
    ? rows.filter((r) => searchKeys.some((k) => String(r[k] ?? "").toLowerCase().includes(q.toLowerCase())))
    : rows
  , [rows, q, searchKeys]);

  const openCreate = () => { setEditing(null); setErrs({}); setForm(defaultValue); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setErrs({}); setForm({ ...defaultValue, ...r }); setOpen(true); };

  const submit = async (e) => {
    e.preventDefault();
    const e2 = validateForm(fields, form);
    setErrs(e2);
    if (Object.keys(e2).length) return;
    setSaving(true);
    try {
      let payload = form;
      for (const f of fields) {
        if (f.rules?.phone) payload = { ...payload, [f.key]: formatPhone(form[f.key]) };
      }
      if (editing) await api.put(`${endpoint}/${editing._id}`, payload);
      else await api.post(endpoint, payload);
      toast.success(editing ? "Updated" : "Created"); setOpen(false); load();
    } catch (err) { toast.error(err?.response?.data?.error || "Save failed"); }
    finally { setSaving(false); }
  };

  const remove = async (r) => {
    if (!confirm("Delete this record?")) return;
    try { await api.delete(`${endpoint}/${r._id}`); toast.success("Deleted"); load(); }
    catch { toast.error("Delete failed"); }
  };

  const Icon = icon;
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {Icon && <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-teal-900 shadow-gold"><Icon className="h-5 w-5" /></div>}
          <div>
            <h2 className="font-display text-2xl font-semibold">{title}</h2>
            {subtitle && <p className="text-sm text-teal-800/60">{subtitle}</p>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-teal-800/50" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…"
              className="h-10 w-56 rounded-xl border border-teal-800/15 bg-white pl-9 pr-3 text-sm outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30" />
          </div>
          <Button onClick={openCreate}><Plus className="h-4 w-4" /> New</Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        {loading ? (
          <div className="grid place-items-center py-16 text-sm text-teal-800/60">Loading…</div>
        ) : filtered.length === 0 ? (
          <EmptyState icon={icon} title={`No ${title.toLowerCase()} yet`} hint="Click New to create your first record." />
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-widest text-teal-800/70">
                <tr>{columns.map((c) => <th key={c.key} className="px-5 py-3">{c.label}</th>)}<th className="px-5 py-3 text-right">Actions</th></tr>
              </thead>
              <tbody className="divide-y divide-teal-800/5">
                {filtered.map((r) => (
                  <tr key={r._id} className="hover:bg-cream-50">
                    {columns.map((c) => (
                      <td key={c.key} className="px-5 py-3 align-middle">
                        {c.render ? c.render(r) : (
                          c.key === "_status" && badge ? <Badge tone={badge(r).tone}>{badge(r).label}</Badge> :
                          String(r[c.key] ?? "—")
                        )}
                      </td>
                    ))}
                    <td className="px-5 py-3 text-right">
                      <div className="inline-flex gap-1">
                        {onPrint && <button onClick={() => onPrint(r)} className="rounded-lg p-2 text-teal-700 hover:bg-cream-100" title="Print"><Printer className="h-4 w-4" /></button>}
                        <button onClick={() => openEdit(r)} className="rounded-lg p-2 text-teal-700 hover:bg-cream-100" title="Edit"><Pencil className="h-4 w-4" /></button>
                        <button onClick={() => remove(r)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" title="Delete"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {renderRow}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? `Edit ${title}` : `New ${title}`}
        footer={<>
          <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={submit} loading={saving}>{editing ? "Save" : "Create"}</Button>
        </>}>
        <form onSubmit={submit} className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {fields.map((f) => {
            if (f.type === "select") {
              return (
                <label key={f.key} className={f.full ? "md:col-span-2" : ""}>
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-teal-800/70">{f.label}</span>
                  <select value={form[f.key] ?? ""} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    className="h-11 w-full rounded-xl border border-teal-800/15 bg-white px-3 text-sm focus:border-gold-500 focus:ring-2 focus:ring-gold-500/30 outline-none">
                    <option value="">—</option>
                    {f.options.map((o) => <option key={typeof o === "string" ? o : o.value} value={typeof o === "string" ? o : o.value}>{typeof o === "string" ? o : o.label}</option>)}
                  </select>
                </label>
              );
            }
            return (
              <Input key={f.key} label={f.label} type={f.type || "text"} required={f.required}
                value={form[f.key] ?? ""}
                error={errs[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: f.type === "number" ? Number(e.target.value) : e.target.value })}
                className={f.full ? "md:col-span-2" : ""} />
            );
          })}
        </form>
      </Modal>
    </div>
  );
}
