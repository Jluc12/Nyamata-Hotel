import { useEffect, useState, useCallback } from "react";
import { BedDouble, CalendarCheck, Plus, Pencil, Trash2, Printer } from "lucide-react";
import toast from "react-hot-toast";
import api from "../lib/api.js";
import { Button, Card, Input, Modal, Badge, EmptyState } from "../components/ui.jsx";
import ResourcePage from "../components/ResourcePage.jsx";
import { rwf, fmtDate } from "../lib/format.js";
import { printHTML } from "../lib/print.js";
import { validateForm, formatPhone } from "../lib/validate.js";

export default function Rooms() {
  const [tab, setTab] = useState("bookings");
  return (
    <div>
      <div className="mb-6 inline-flex rounded-2xl bg-white p-1 shadow-soft">
        {[["bookings","Bookings"],["rooms","Rooms"]].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)}
            className={`px-5 py-2 text-sm font-semibold rounded-xl transition-smooth ${tab===k?"bg-gold-gradient text-teal-900 shadow-gold":"text-teal-800/70 hover:text-teal-900"}`}>{l}</button>
        ))}
      </div>
      {tab === "rooms" ? <RoomsList /> : <BookingsList />}
    </div>
  );
}

function RoomsList() {
  return (
    <ResourcePage
      title="Rooms" subtitle="Manage room inventory" icon={BedDouble} endpoint="/rooms"
      searchKeys={["roomNumber","roomType","status"]}
      defaultValue={{ roomNumber: "", roomType: "Single", pricePerNight: 0, status: "Available" }}
      columns={[
        { key: "roomNumber", label: "Number" },
        { key: "roomType", label: "Type" },
        { key: "pricePerNight", label: "Price", render: (r) => rwf(r.pricePerNight) },
        { key: "_status", label: "Status" },
      ]}
      badge={(r) => r.status === "Available" ? { tone: "success", label: "Available" } : r.status === "Occupied" ? { tone: "gold", label: "Occupied" } : { tone: "warning", label: r.status }}
      fields={[
        { key: "roomNumber", label: "Room number", required: true },
        { key: "roomType", label: "Type", type: "select", options: ["Single","Double","Twin","Suite","Deluxe"], required: true },
        { key: "pricePerNight", label: "Price / night (RWF)", type: "number", required: true },
        { key: "status", label: "Status", type: "select", options: ["Available","Occupied","Maintenance"] },
      ]}
    />
  );
}

function BookingsList() {
  const [rows, setRows] = useState([]); const [rooms, setRooms] = useState([]);
  const [open, setOpen] = useState(false); const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [errs, setErrs] = useState({});
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    api.get("/room-bookings").then(({ data }) => setRows(data));
    api.get("/rooms").then(({ data }) => setRooms(data));
  }, []);

  useEffect(() => { load(); }, [load]);

  const openCreate = () => { setEditing(null); setErrs({}); setForm({ guestName:"", guestPhone:"", roomId:"", checkIn:"", checkOut:"", totalAmount:0, amountPaid:0, receivedBy:"" }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setErrs({}); setForm({ ...r, checkIn: r.checkIn?.slice(0,10), checkOut: r.checkOut?.slice(0,10) }); setOpen(true); };

  const submit = async (e) => {
    e.preventDefault();
    const e2 = validateForm([
      { key: "guestName", label: "Guest name", rules: { required: true, name: true } },
      { key: "guestPhone", label: "Guest phone", rules: { phone: true } },
      { key: "receivedBy", label: "Received by", rules: { name: true } },
    ], form);
    setErrs(e2);
    if (Object.keys(e2).length) return;
    setSaving(true);
    try {
      const room = rooms.find((x) => x._id === form.roomId);
      const payload = { ...form, guestPhone: formatPhone(form.guestPhone), roomNumber: room?.roomNumber };
      if (editing) await api.put(`/room-bookings/${editing._id}`, payload);
      else await api.post("/room-bookings", payload);
      toast.success("Saved"); setOpen(false); load();
    } catch (err) { toast.error(err?.response?.data?.error || "Save failed"); }
    finally { setSaving(false); }
  };

  const remove = async (r) => { if (!confirm("Delete booking?")) return; await api.delete(`/room-bookings/${r._id}`); load(); };

  const print = (r) => printHTML(`Bill — ${r.guestName}`, `
    <h2>Guest Bill</h2><div class="muted">${new Date().toLocaleString()}</div>
    <table><tbody>
      <tr><th>Guest</th><td>${r.guestName}</td><th>Phone</th><td>${r.guestPhone||"—"}</td></tr>
      <tr><th>Room</th><td>${r.roomNumber||"—"}</td><th>Nights</th><td>${r.nights}</td></tr>
      <tr><th>Check-in</th><td>${fmtDate(r.checkIn)}</td><th>Check-out</th><td>${fmtDate(r.checkOut)}</td></tr>
    </tbody></table>
    <div class="total right">Total: ${rwf(r.totalAmount)}<br/>Paid: ${rwf(r.amountPaid)}<br/>Balance: ${rwf(r.totalAmount - r.amountPaid)}</div>
    <p>Status: <span class="badge">${r.paymentStatus}</span> · Received by: ${r.receivedBy||"—"}</p>`);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-teal-900 shadow-gold"><CalendarCheck className="h-5 w-5" /></div>
          <div><h2 className="font-display text-2xl font-semibold">Room Bookings</h2><p className="text-sm text-teal-800/60">Check-ins, payments and bills</p></div>
        </div>
        <Button onClick={openCreate}><Plus className="h-4 w-4" /> New booking</Button>
      </div>

      <Card className="overflow-hidden">
        {rows.length === 0 ? <EmptyState icon={CalendarCheck} title="No bookings yet" hint="Create your first guest booking." /> : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-widest text-teal-800/70">
                <tr><th className="px-5 py-3">Guest</th><th className="px-5 py-3">Room</th><th className="px-5 py-3">Stay</th><th className="px-5 py-3">Total</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr>
              </thead>
              <tbody className="divide-y divide-teal-800/5">
                {rows.map((r) => (
                  <tr key={r._id} className="hover:bg-cream-50">
                    <td className="px-5 py-3"><div className="font-semibold">{r.guestName}</div><div className="text-xs text-teal-800/60">{r.guestPhone}</div></td>
                    <td className="px-5 py-3">{r.roomNumber||"—"}</td>
                    <td className="px-5 py-3 text-xs">{fmtDate(r.checkIn)} → {fmtDate(r.checkOut)}<div className="text-teal-800/60">{r.nights} night(s)</div></td>
                    <td className="px-5 py-3">{rwf(r.totalAmount)}<div className="text-xs text-teal-800/60">Paid {rwf(r.amountPaid)}</div></td>
                    <td className="px-5 py-3"><Badge tone={r.paymentStatus==="Paid"?"success":r.paymentStatus==="Partial"?"warning":"muted"}>{r.paymentStatus}</Badge></td>
                    <td className="px-5 py-3 text-right">
                      <button onClick={() => print(r)} className="rounded-lg p-2 text-teal-700 hover:bg-cream-100"><Printer className="h-4 w-4"/></button>
                      <button onClick={() => openEdit(r)} className="rounded-lg p-2 text-teal-700 hover:bg-cream-100"><Pencil className="h-4 w-4"/></button>
                      <button onClick={() => remove(r)} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4"/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title={editing?"Edit booking":"New booking"} wide
        footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={submit} loading={saving}>Save</Button></>}>
        <form onSubmit={submit} className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <Input label="Guest name" required value={form.guestName||""} error={errs.guestName} onChange={(e)=>setForm({...form,guestName:e.target.value})} />
          <Input label="Guest phone" value={form.guestPhone||""} error={errs.guestPhone} onChange={(e)=>setForm({...form,guestPhone:e.target.value})} placeholder="07XXXXXXXX" />
          <label><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-teal-800/70">Room</span>
            <select value={form.roomId||""} onChange={(e)=>setForm({...form,roomId:e.target.value})} className="h-11 w-full rounded-xl border border-teal-800/15 bg-white px-3 text-sm">
              <option value="">— Select —</option>
              {rooms.map((r) => <option key={r._id} value={r._id}>{r.roomNumber} · {r.roomType} · {rwf(r.pricePerNight)}</option>)}
            </select>
          </label>
          <Input label="Received by" value={form.receivedBy||""} error={errs.receivedBy} onChange={(e)=>setForm({...form,receivedBy:e.target.value})} />
          <Input label="Check-in" type="date" required value={form.checkIn||""} onChange={(e)=>setForm({...form,checkIn:e.target.value})} />
          <Input label="Check-out" type="date" required value={form.checkOut||""} onChange={(e)=>setForm({...form,checkOut:e.target.value})} />
          <Input label="Total amount (RWF)" type="number" value={form.totalAmount||0} onChange={(e)=>setForm({...form,totalAmount:Number(e.target.value)})} />
          <Input label="Amount paid (RWF)" type="number" value={form.amountPaid||0} onChange={(e)=>setForm({...form,amountPaid:Number(e.target.value)})} />
        </form>
      </Modal>
    </div>
  );
}
