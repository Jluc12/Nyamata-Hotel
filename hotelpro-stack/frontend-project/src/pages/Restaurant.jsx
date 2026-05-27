import { useEffect, useState } from "react";
import { UtensilsCrossed, Plus, Trash2, Printer, ShoppingCart, Pencil } from "lucide-react";
import toast from "react-hot-toast";
import api from "../lib/api.js";
import { Button, Card, Input, Modal, Badge, EmptyState } from "../components/ui.jsx";
import ResourcePage from "../components/ResourcePage.jsx";
import { rwf, fmtDate } from "../lib/format.js";
import { printHTML } from "../lib/print.js";

export default function Restaurant() {
  const [tab, setTab] = useState("orders");
  return (
    <div>
      <div className="mb-6 inline-flex rounded-2xl bg-white p-1 shadow-soft">
        {[["orders","Orders"],["menu","Menu"]].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)}
            className={`px-5 py-2 text-sm font-semibold rounded-xl transition-smooth ${tab===k?"bg-gold-gradient text-teal-900 shadow-gold":"text-teal-800/70 hover:text-teal-900"}`}>{l}</button>
        ))}
      </div>
      {tab==="menu" ? <Menu /> : <Orders />}
    </div>
  );
}

function Menu() {
  return (
    <ResourcePage title="Menu items" subtitle="Food & drinks catalog" icon={UtensilsCrossed} endpoint="/menu"
      searchKeys={["itemName","itemCode","category"]}
      defaultValue={{ itemCode: "", itemName: "", category: "Food", unitPrice: 0 }}
      columns={[
        { key: "itemCode", label: "Code" },
        { key: "itemName", label: "Item" },
        { key: "category", label: "Category" },
        { key: "unitPrice", label: "Price", render: (r) => rwf(r.unitPrice) },
      ]}
      fields={[
        { key: "itemCode", label: "Item code", required: true },
        { key: "itemName", label: "Item name", required: true, rules: { name: true } },
        { key: "category", label: "Category", type: "select", options: ["Food","Drink","Dessert","Special"] },
        { key: "unitPrice", label: "Unit price (RWF)", type: "number", required: true },
      ]}
    />
  );
}

function Orders() {
  const [rows, setRows] = useState([]); const [menu, setMenu] = useState([]);
  const [open, setOpen] = useState(false); const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ customerName: "", items: [], amountPaid: 0 });
  const [saving, setSaving] = useState(false);

  const load = () => { api.get("/orders").then(({data})=>setRows(data)); api.get("/menu").then(({data})=>setMenu(data)); };
  useEffect(load, []);

  const total = (form.items||[]).reduce((s,l)=>s + Number(l.qty||0)*Number(l.unitPrice||0), 0);

  const addLine = (m) => {
    const ex = form.items.find((l) => l.itemId === m._id);
    if (ex) setForm({ ...form, items: form.items.map((l) => l.itemId===m._id ? { ...l, qty: l.qty+1 } : l) });
    else setForm({ ...form, items: [...form.items, { itemId: m._id, itemName: m.itemName, qty: 1, unitPrice: m.unitPrice }] });
  };
  const setQty = (i, q) => setForm({ ...form, items: form.items.map((l,idx) => idx===i ? { ...l, qty: Math.max(1, q) } : l) });
  const rm = (i) => setForm({ ...form, items: form.items.filter((_,idx) => idx!==i) });

  const openCreate = () => { setEditing(null); setForm({ customerName:"", items:[], amountPaid:0 }); setOpen(true); };
  const openEdit = (r) => { setEditing(r); setForm({ customerName: r.customerName||"", items: r.items||[], amountPaid: r.amountPaid||0 }); setOpen(true); };

  const submit = async () => {
    setSaving(true);
    try {
      const payload = { customerName: form.customerName, items: form.items, amountPaid: Number(form.amountPaid||0) };
      if (editing) await api.put(`/orders/${editing._id}`, payload);
      else await api.post("/orders", payload);
      toast.success("Saved"); setOpen(false); load();
    } catch (err) { toast.error(err?.response?.data?.error || "Save failed"); }
    finally { setSaving(false); }
  };

  const remove = async (r) => { if (!confirm("Delete order?")) return; await api.delete(`/orders/${r._id}`); load(); };

  const print = (r) => printHTML(`Receipt — ${r.customerName||"Walk-in"}`, `
    <h2>Restaurant Receipt</h2><div class="muted">${new Date(r.orderDate).toLocaleString()}</div>
    <table><thead><tr><th>Item</th><th class="right">Qty</th><th class="right">Price</th><th class="right">Total</th></tr></thead>
    <tbody>${(r.items||[]).map(l=>`<tr><td>${l.itemName}</td><td class="right">${l.qty}</td><td class="right">${rwf(l.unitPrice)}</td><td class="right">${rwf(l.qty*l.unitPrice)}</td></tr>`).join("")}</tbody></table>
    <div class="total right">Total: ${rwf(r.totalAmount)} · Paid: ${rwf(r.amountPaid)} · Balance: ${rwf(r.totalAmount-r.amountPaid)}</div>
    <p>Status: <span class="badge">${r.paymentStatus}</span> · Customer: ${r.customerName||"Walk-in"}</p>`);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-teal-900 shadow-gold"><ShoppingCart className="h-5 w-5"/></div>
          <div><h2 className="font-display text-2xl font-semibold">Restaurant Orders</h2><p className="text-sm text-teal-800/60">Cart, receipts and payments</p></div>
        </div>
        <Button onClick={openCreate}><Plus className="h-4 w-4"/> New order</Button>
      </div>

      <Card className="overflow-hidden">
        {rows.length===0 ? <EmptyState icon={UtensilsCrossed} title="No orders yet" hint="Add a menu item, then create an order." /> : (
          <div className="overflow-x-auto"><table className="min-w-full text-sm">
            <thead className="bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-widest text-teal-800/70">
              <tr><th className="px-5 py-3">Customer</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Items</th><th className="px-5 py-3">Total</th><th className="px-5 py-3">Status</th><th className="px-5 py-3 text-right">Actions</th></tr>
            </thead><tbody className="divide-y divide-teal-800/5">
              {rows.map((r)=>(
                <tr key={r._id} className="hover:bg-cream-50">
                  <td className="px-5 py-3 font-semibold">{r.customerName||"Walk-in"}</td>
                  <td className="px-5 py-3 text-xs">{fmtDate(r.orderDate)}</td>
                  <td className="px-5 py-3 text-xs">{(r.items||[]).length} item(s)</td>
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

      <Modal open={open} onClose={()=>setOpen(false)} wide title={editing?"Edit order":"New order"}
        footer={<><Button variant="ghost" onClick={()=>setOpen(false)}>Cancel</Button><Button onClick={submit} loading={saving}>Save order</Button></>}>
        <div className="grid gap-5 md:grid-cols-5">
          <div className="md:col-span-2">
            <Input label="Customer" value={form.customerName} onChange={(e)=>setForm({...form,customerName:e.target.value})} placeholder="Walk-in" />
            <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-teal-800/70">Menu</div>
            <div className="mt-2 max-h-72 space-y-1 overflow-y-auto rounded-xl border border-teal-800/10 bg-cream-50 p-2">
              {menu.length===0 && <div className="p-3 text-sm text-teal-800/60">Add menu items first.</div>}
              {menu.map(m=>(
                <button key={m._id} onClick={()=>addLine(m)} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-white">
                  <span><span className="font-semibold">{m.itemName}</span> <span className="text-xs text-teal-800/60">· {m.category}</span></span>
                  <span className="text-xs text-teal-800/70">{rwf(m.unitPrice)} +</span>
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-teal-800/70">Cart</div>
            <div className="mt-2 rounded-xl border border-teal-800/10">
              <table className="min-w-full text-sm">
                <thead className="bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-widest text-teal-800/70">
                  <tr><th className="px-3 py-2">Item</th><th className="px-3 py-2 text-right">Qty</th><th className="px-3 py-2 text-right">Price</th><th className="px-3 py-2 text-right">Line</th><th></th></tr>
                </thead><tbody>
                  {form.items.length===0 && <tr><td colSpan="5" className="px-3 py-6 text-center text-teal-800/60 text-sm">Pick items from the menu →</td></tr>}
                  {form.items.map((l,i)=>(
                    <tr key={i} className="border-t border-teal-800/5">
                      <td className="px-3 py-2">{l.itemName}</td>
                      <td className="px-3 py-2 text-right"><input type="number" min="1" value={l.qty} onChange={(e)=>setQty(i,Number(e.target.value))} className="h-8 w-16 rounded border border-teal-800/15 px-2 text-right"/></td>
                      <td className="px-3 py-2 text-right">{rwf(l.unitPrice)}</td>
                      <td className="px-3 py-2 text-right">{rwf(l.qty*l.unitPrice)}</td>
                      <td className="px-3 py-2 text-right"><button onClick={()=>rm(i)} className="text-red-600"><Trash2 className="h-4 w-4"/></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-cream-100 px-4 py-3"><div className="text-[11px] uppercase tracking-widest text-teal-800/60">Total</div><div className="font-display text-2xl font-bold">{rwf(total)}</div></div>
              <Input label="Amount paid (RWF)" type="number" value={form.amountPaid} onChange={(e)=>setForm({...form,amountPaid:Number(e.target.value)})} />
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
