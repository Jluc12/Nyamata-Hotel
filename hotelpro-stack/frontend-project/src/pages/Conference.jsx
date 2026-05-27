import { useEffect, useState, useCallback } from "react";
import { Presentation, CalendarCheck, Plus, Pencil, Trash2, Printer } from "lucide-react";
import toast from "react-hot-toast";
import api from "../lib/api.js";
import { Button, Card, Input, Modal, Badge, EmptyState } from "../components/ui.jsx";
import ResourcePage from "../components/ResourcePage.jsx";
import { rwf, fmtDate } from "../lib/format.js";
import { printHTML } from "../lib/print.js";
import { validateForm, formatPhone } from "../lib/validate.js";

export default function Conference() {
  const [tab, setTab] = useState("bookings");
  return (
    <div>
      <div className="mb-6 inline-flex rounded-2xl bg-white p-1 shadow-soft">
        {[["bookings","Bookings"],["halls","Halls"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} className={`px-5 py-2 text-sm font-semibold rounded-xl transition-smooth ${tab===k?"bg-gold-gradient text-teal-900 shadow-gold":"text-teal-800/70 hover:text-teal-900"}`}>{l}</button>
        ))}
      </div>
      {tab==="halls" ? <Halls/> : <Bookings/>}
    </div>
  );
}

function Halls() {
  return (
    <ResourcePage title="Halls" subtitle="Conference & event halls" icon={Presentation} endpoint="/halls"
      searchKeys={["hallName","status"]}
      defaultValue={{ hallName:"", capacity:0, pricePerDay:0, status:"Available" }}
      columns={[
        { key:"hallName", label:"Hall" },
        { key:"capacity", label:"Capacity" },
        { key:"pricePerDay", label:"Price/day", render:(r)=>rwf(r.pricePerDay) },
        { key:"_status", label:"Status" },
      ]}
      badge={(r)=> r.status==="Available"?{tone:"success",label:"Available"}:r.status==="Booked"?{tone:"gold",label:"Booked"}:{tone:"warning",label:r.status}}
      fields={[
        { key:"hallName", label:"Hall name", required:true, rules:{name:true} },
        { key:"capacity", label:"Capacity", type:"number", required:true },
        { key:"pricePerDay", label:"Price / day (RWF)", type:"number", required:true },
        { key:"status", label:"Status", type:"select", options:["Available","Booked","Maintenance"] },
      ]}
    />
  );
}

function Bookings() {
  const [rows,setRows] = useState([]); const [halls,setHalls] = useState([]);
  const [open,setOpen] = useState(false); const [editing,setEditing] = useState(null);
  const [form,setForm] = useState({});
  const [errs, setErrs] = useState({});
  const [saving,setSaving] = useState(false);

  const load = useCallback(() => { api.get("/hall-bookings").then(({data})=>setRows(data)); api.get("/halls").then(({data})=>setHalls(data)); }, []);
  useEffect(() => { load(); }, [load]);

  const openCreate = () => { setEditing(null); setErrs({}); setForm({ customerName:"", customerPhone:"", hallId:"", bookingDate:"", durationDays:1, totalAmount:0, amountPaid:0, receivedBy:"" }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setErrs({}); setForm({ ...r, bookingDate: r.bookingDate?.slice(0,10) }); setOpen(true); };

  const submit = async (e) => {
    e.preventDefault();
    const e2 = validateForm([
      { key: "customerName", label: "Customer name", rules: { required: true, name: true } },
      { key: "customerPhone", label: "Phone", rules: { phone: true } },
      { key: "receivedBy", label: "Received by", rules: { name: true } },
    ], form);
    setErrs(e2);
    if (Object.keys(e2).length) return;
    setSaving(true);
    try {
      const hall = halls.find(h=>h._id===form.hallId);
      const payload = { ...form, customerPhone: formatPhone(form.customerPhone), hallName: hall?.hallName };
      if (editing) await api.put(`/hall-bookings/${editing._id}`, payload);
      else await api.post("/hall-bookings", payload);
      toast.success("Saved"); setOpen(false); load();
    } catch (err) { toast.error(err?.response?.data?.error || "Save failed"); }
    finally { setSaving(false); }
  };

  const remove = async (r) => { if (!confirm("Delete?")) return; await api.delete(`/hall-bookings/${r._id}`); load(); };

  const print = (r) => printHTML(`Conference Invoice — ${r.customerName}`, `
    <h2>Conference Invoice</h2><div class="muted">${new Date().toLocaleString()}</div>
    <table><tbody>
      <tr><th>Customer</th><td>${r.customerName}</td><th>Phone</th><td>${r.customerPhone||"—"}</td></tr>
      <tr><th>Hall</th><td>${r.hallName||"—"}</td><th>Date</th><td>${fmtDate(r.bookingDate)}</td></tr>
      <tr><th>Days</th><td>${r.durationDays}</td><th>Received by</th><td>${r.receivedBy||"—"}</td></tr>
    </tbody></table>
    <div class="total right">Total: ${rwf(r.totalAmount)} · Paid: ${rwf(r.amountPaid)} · Balance: ${rwf(r.totalAmount-r.amountPaid)}</div>
    <p>Status: <span class="badge">${r.paymentStatus}</span></p>`);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-teal-900 shadow-gold"><CalendarCheck className="h-5 w-5"/></div>
          <div><h2 className="font-display text-2xl font-semibold">Hall Bookings</h2><p className="text-sm text-teal-800/60">Conference reservations</p></div>
        </div>
        <Button onClick={openCreate}><Plus className="h-4 w-4"/> New booking</Button>
      </div>
      <Card className="overflow-hidden">
        {rows.length===0 ? <EmptyState icon={CalendarCheck} title="No bookings yet" hint="Add a hall, then book it." /> : (
          <div className="overflow-x-auto"><table className="min-w-full text-sm">
            <thead className="bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-widest text-teal-800/70">
              <tr><th className="px-5 py-3">Customer</th><th className="px-5 py-3">Hall</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Total</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr>
            </thead><tbody className="divide-y divide-teal-800/5">
              {rows.map((r)=>(
                <tr key={r._id}>
                  <td className="px-5 py-3"><div className="font-semibold">{r.customerName}</div><div className="text-xs text-teal-800/60">{r.customerPhone}</div></td>
                  <td className="px-5 py-3">{r.hallName||"—"}</td>
                  <td className="px-5 py-3 text-xs">{fmtDate(r.bookingDate)}<div className="text-teal-800/60">{r.durationDays} day(s)</div></td>
                  <td className="px-5 py-3">{rwf(r.totalAmount)}<div className="text-xs text-teal-800/60">Paid {rwf(r.amountPaid)}</div></td>
                  <td className="px-5 py-3"><Badge tone={r.paymentStatus==="Paid"?"success":r.paymentStatus==="Partial"?"warning":"muted"}>{r.paymentStatus}</Badge></td>
                  <td className="px-5 py-3 text-right">
                    <button onClick={()=>print(r)} className="rounded-lg p-2 text-teal-700 hover:bg-cream-100"><Printer className="h-4 w-4"/></button>
                    <button onClick={()=>openEdit(r)} className="rounded-lg p-2 text-teal-700 hover:bg-cream-100"><Pencil className="h-4 w-4"/></button>
                    <button onClick={()=>remove(r)} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4"/></button>
                  </td>
                </tr>
              ))}
            </tbody></table></div>
        )}
      </Card>

      <Modal open={open} onClose={()=>setOpen(false)} title={editing?"Edit booking":"New booking"} wide
        footer={<><Button variant="ghost" onClick={()=>setOpen(false)}>Cancel</Button><Button onClick={submit} loading={saving}>Save</Button></>}>
        <form onSubmit={submit} className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Input label="Customer" required value={form.customerName||""} error={errs.customerName} onChange={(e)=>setForm({...form,customerName:e.target.value})}/>
          <Input label="Phone" value={form.customerPhone||""} error={errs.customerPhone} onChange={(e)=>setForm({...form,customerPhone:e.target.value})} placeholder="07XXXXXXXX"/>
          <label><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-teal-800/70">Hall</span>
            <select value={form.hallId||""} onChange={(e)=>setForm({...form,hallId:e.target.value})} className="h-11 w-full rounded-xl border border-teal-800/15 bg-white px-3 text-sm">
              <option value="">— Select —</option>
              {halls.map(h=><option key={h._id} value={h._id}>{h.hallName} · cap {h.capacity} · {rwf(h.pricePerDay)}/day</option>)}
            </select>
          </label>
          <Input label="Received by" value={form.receivedBy||""} error={errs.receivedBy} onChange={(e)=>setForm({...form,receivedBy:e.target.value})}/>
          <Input label="Date" type="date" required value={form.bookingDate||""} onChange={(e)=>setForm({...form,bookingDate:e.target.value})}/>
          <Input label="Duration (days)" type="number" min="1" value={form.durationDays||1} onChange={(e)=>setForm({...form,durationDays:Number(e.target.value)})}/>
          <Input label="Total (RWF)" type="number" value={form.totalAmount||0} onChange={(e)=>setForm({...form,totalAmount:Number(e.target.value)})}/>
          <Input label="Paid (RWF)" type="number" value={form.amountPaid||0} onChange={(e)=>setForm({...form,amountPaid:Number(e.target.value)})}/>
        </form>
      </Modal>
    </div>
  );
}
