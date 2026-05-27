import { useEffect, useState } from "react";
import { Boxes, Truck, ArrowDownCircle, ArrowUpCircle, Plus, Trash2, Pencil } from "lucide-react";
import toast from "react-hot-toast";
import api from "../lib/api.js";
import { Button, Card, Input, Modal, Badge, EmptyState } from "../components/ui.jsx";
import ResourcePage from "../components/ResourcePage.jsx";
import { rwf, fmtDate } from "../lib/format.js";

export default function Inventory() {
  const [tab, setTab] = useState("items");
  return (
    <div>
      <div className="mb-6 inline-flex rounded-2xl bg-white p-1 shadow-soft">
        {[["items","Items"],["movements","Stock movements"],["suppliers","Suppliers"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} className={`px-5 py-2 text-sm font-semibold rounded-xl transition-smooth ${tab===k?"bg-gold-gradient text-teal-900 shadow-gold":"text-teal-800/70 hover:text-teal-900"}`}>{l}</button>
        ))}
      </div>
      {tab==="items" && <Items/>}
      {tab==="movements" && <Movements/>}
      {tab==="suppliers" && <Suppliers/>}
    </div>
  );
}

function Items() {
  return (
    <ResourcePage title="Inventory items" subtitle="Stock catalog" icon={Boxes} endpoint="/inventory"
      searchKeys={["itemName","category"]}
      defaultValue={{ itemName:"", category:"General", unitPrice:0, quantityInStock:0, reorderLevel:5 }}
      columns={[
        { key:"itemName", label:"Item" },
        { key:"category", label:"Category" },
        { key:"unitPrice", label:"Unit price", render:(r)=>rwf(r.unitPrice) },
        { key:"quantityInStock", label:"Stock", render:(r)=> (
          <span className="inline-flex items-center gap-2">{r.quantityInStock}
            {Number(r.quantityInStock) <= Number(r.reorderLevel) && <Badge tone="warning">Low</Badge>}
          </span>) },
        { key:"reorderLevel", label:"Reorder ≤" },
      ]}
      fields={[
        { key:"itemName", label:"Item name", required:true },
        { key:"category", label:"Category", type:"select", options:["General","Food","Drink","Cleaning","Linen","Office"] },
        { key:"unitPrice", label:"Unit price (RWF)", type:"number" },
        { key:"quantityInStock", label:"Opening stock", type:"number" },
        { key:"reorderLevel", label:"Reorder level", type:"number" },
      ]}
    />
  );
}

function Suppliers() {
  return (
    <ResourcePage title="Suppliers" subtitle="Vendors and contacts" icon={Truck} endpoint="/suppliers"
      searchKeys={["supplierName","phone"]}
      defaultValue={{ supplierName:"", phone:"" }}
      columns={[ { key:"supplierName", label:"Supplier"}, { key:"phone", label:"Phone"} ]}
      fields={[ { key:"supplierName", label:"Supplier name", required:true, rules:{name:true} }, { key:"phone", label:"Phone", rules:{phone:true} } ]}
    />
  );
}

function Movements() {
  const [rows,setRows] = useState([]); const [items,setItems] = useState([]); const [sups,setSups] = useState([]);
  const [open,setOpen] = useState(false); const [form,setForm] = useState({ itemId:"", supplierId:"", movementType:"IN", quantity:1, note:"" });
  const [saving,setSaving] = useState(false);

  const load = () => {
    api.get("/stock-movements").then(({data})=>setRows(data));
    api.get("/inventory").then(({data})=>setItems(data));
    api.get("/suppliers").then(({data})=>setSups(data));
  };
  useEffect(load,[]);

  const submit = async (e) => {
    e.preventDefault(); setSaving(true);
    try { await api.post("/stock-movements", form); toast.success("Saved"); setOpen(false); setForm({itemId:"",supplierId:"",movementType:"IN",quantity:1,note:""}); load(); }
    catch (err) { toast.error(err?.response?.data?.error||"Save failed"); }
    finally { setSaving(false); }
  };
  const remove = async (r) => { if (!confirm("Delete movement?")) return; await api.delete(`/stock-movements/${r._id}`); load(); };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-teal-900 shadow-gold"><ArrowDownCircle className="h-5 w-5"/></div>
          <div><h2 className="font-display text-2xl font-semibold">Stock movements</h2><p className="text-sm text-teal-800/60">IN / OUT — adjusts inventory automatically</p></div>
        </div>
        <Button onClick={()=>setOpen(true)}><Plus className="h-4 w-4"/> New movement</Button>
      </div>
      <Card className="overflow-hidden">
        {rows.length===0 ? <EmptyState icon={ArrowDownCircle} title="No movements" hint="Add items first, then record movements." /> : (
          <div className="overflow-x-auto"><table className="min-w-full text-sm">
            <thead className="bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-widest text-teal-800/70">
              <tr><th className="px-5 py-3">Date</th><th className="px-5 py-3">Item</th><th className="px-5 py-3">Type</th><th className="px-5 py-3">Qty</th><th className="px-5 py-3">Supplier</th><th className="px-5 py-3">Note</th><th className="px-5 py-3"></th></tr>
            </thead><tbody className="divide-y divide-teal-800/5">
              {rows.map((r)=>(
                <tr key={r._id}>
                  <td className="px-5 py-3 text-xs">{fmtDate(r.movementDate)}</td>
                  <td className="px-5 py-3">{r.itemId?.itemName||"—"}</td>
                  <td className="px-5 py-3"><Badge tone={r.movementType==="IN"?"success":"warning"}>{r.movementType==="IN"?<><ArrowDownCircle className="h-3 w-3"/> IN</>:<><ArrowUpCircle className="h-3 w-3"/> OUT</>}</Badge></td>
                  <td className="px-5 py-3">{r.quantity}</td>
                  <td className="px-5 py-3">{r.supplierId?.supplierName||"—"}</td>
                  <td className="px-5 py-3 text-xs text-teal-800/70">{r.note||"—"}</td>
                  <td className="px-5 py-3 text-right"><button onClick={()=>remove(r)} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4"/></button></td>
                </tr>
              ))}
            </tbody></table></div>
        )}
      </Card>

      <Modal open={open} onClose={()=>setOpen(false)} title="New stock movement"
        footer={<><Button variant="ghost" onClick={()=>setOpen(false)}>Cancel</Button><Button onClick={submit} loading={saving}>Save</Button></>}>
        <form onSubmit={submit} className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="md:col-span-2"><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-teal-800/70">Item</span>
            <select required value={form.itemId} onChange={(e)=>setForm({...form,itemId:e.target.value})} className="h-11 w-full rounded-xl border border-teal-800/15 bg-white px-3 text-sm">
              <option value="">— Select —</option>{items.map(i=><option key={i._id} value={i._id}>{i.itemName} (stock {i.quantityInStock})</option>)}
            </select></label>
          <label><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-teal-800/70">Type</span>
            <select value={form.movementType} onChange={(e)=>setForm({...form,movementType:e.target.value})} className="h-11 w-full rounded-xl border border-teal-800/15 bg-white px-3 text-sm">
              <option value="IN">IN</option><option value="OUT">OUT</option>
            </select></label>
          <Input label="Quantity" type="number" min="1" required value={form.quantity} onChange={(e)=>setForm({...form,quantity:Number(e.target.value)})}/>
          <label className="md:col-span-2"><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-teal-800/70">Supplier (optional)</span>
            <select value={form.supplierId} onChange={(e)=>setForm({...form,supplierId:e.target.value})} className="h-11 w-full rounded-xl border border-teal-800/15 bg-white px-3 text-sm">
              <option value="">—</option>{sups.map(s=><option key={s._id} value={s._id}>{s.supplierName}</option>)}
            </select></label>
          <Input label="Note" className="md:col-span-2" value={form.note} onChange={(e)=>setForm({...form,note:e.target.value})}/>
        </form>
      </Modal>
    </div>
  );
}
