import { useEffect, useState } from "react";
import { Users2, Wallet, Plus, Pencil, Trash2, Printer } from "lucide-react";
import toast from "react-hot-toast";
import api from "../lib/api.js";
import { Button, Card, Input, Modal, Badge, EmptyState } from "../components/ui.jsx";
import ResourcePage from "../components/ResourcePage.jsx";
import { rwf, fmtDate } from "../lib/format.js";
import { printHTML } from "../lib/print.js";

export default function Payroll() {
  const [tab, setTab] = useState("payslips");
  return (
    <div>
      <div className="mb-6 inline-flex rounded-2xl bg-white p-1 shadow-soft">
        {[["payslips","Payslips"],["employees","Employees"]].map(([k,l])=>(
          <button key={k} onClick={()=>setTab(k)} className={`px-5 py-2 text-sm font-semibold rounded-xl transition-smooth ${tab===k?"bg-gold-gradient text-teal-900 shadow-gold":"text-teal-800/70 hover:text-teal-900"}`}>{l}</button>
        ))}
      </div>
      {tab==="employees" ? <Employees/> : <Payslips/>}
    </div>
  );
}

function Employees() {
  return (
    <ResourcePage title="Employees" subtitle="Staff records" icon={Users2} endpoint="/employees"
      searchKeys={["fullName","position","phone"]}
      defaultValue={{ fullName:"", position:"", phone:"", basicSalary:0 }}
      columns={[
        { key:"fullName", label:"Name" },
        { key:"position", label:"Position" },
        { key:"phone", label:"Phone" },
        { key:"basicSalary", label:"Basic salary", render:(r)=>rwf(r.basicSalary) },
      ]}
      fields={[
        { key:"fullName", label:"Full name", required:true, rules:{name:true} },
        { key:"position", label:"Position" },
        { key:"phone", label:"Phone", rules:{phone:true} },
        { key:"basicSalary", label:"Basic salary (RWF)", type:"number", required:true },
      ]}
    />
  );
}

function Payslips() {
  const [rows,setRows] = useState([]); const [emps,setEmps] = useState([]);
  const [open,setOpen] = useState(false); const [editing,setEditing] = useState(null);
  const [form,setForm] = useState({});
  const [saving,setSaving] = useState(false);

  const load = () => { api.get("/payrolls").then(({data})=>setRows(data)); api.get("/employees").then(({data})=>setEmps(data)); };
  useEffect(load,[]);

  const openCreate = () => {
    const cur = new Date(); const m = `${cur.getFullYear()}-${String(cur.getMonth()+1).padStart(2,"0")}`;
    setEditing(null); setForm({ employeeId:"", payMonth:m, basicSalary:0, allowance:0, deduction:0, paymentDate:"" }); setOpen(true);
  };
  const openEdit = (r) => { setEditing(r); setForm({ ...r, paymentDate: r.paymentDate?.slice(0,10) }); setOpen(true); };

  const pickEmp = (id) => {
    const e = emps.find(x=>x._id===id);
    setForm((f) => ({ ...f, employeeId: id, basicSalary: e?.basicSalary ?? f.basicSalary }));
  };

  const submit = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      if (editing) await api.put(`/payrolls/${editing._id}`, form);
      else await api.post("/payrolls", form);
      toast.success("Saved"); setOpen(false); load();
    } catch (err) { toast.error(err?.response?.data?.error||"Save failed"); }
    finally { setSaving(false); }
  };
  const remove = async (r) => { if (!confirm("Delete payslip?")) return; await api.delete(`/payrolls/${r._id}`); load(); };

  const print = (r) => {
    const emp = emps.find(e=>e._id===(r.employeeId?._id||r.employeeId));
    printHTML(`Payslip — ${emp?.fullName||""} — ${r.payMonth}`, `
      <h2>Payslip</h2><div class="muted">Month: ${r.payMonth}</div>
      <table><tbody>
        <tr><th>Employee</th><td>${emp?.fullName||"—"}</td><th>Position</th><td>${emp?.position||"—"}</td></tr>
        <tr><th>Basic salary</th><td>${rwf(r.basicSalary)}</td><th>Allowance</th><td>${rwf(r.allowance)}</td></tr>
        <tr><th>Deduction</th><td>${rwf(r.deduction)}</td><th>Payment date</th><td>${fmtDate(r.paymentDate)}</td></tr>
      </tbody></table>
      <div class="total right">Net pay: ${rwf(r.totalSalary)}</div>`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-teal-900 shadow-gold"><Wallet className="h-5 w-5"/></div>
          <div><h2 className="font-display text-2xl font-semibold">Payslips</h2><p className="text-sm text-teal-800/60">Monthly payroll</p></div>
        </div>
        <Button onClick={openCreate}><Plus className="h-4 w-4"/> New payslip</Button>
      </div>

      <Card className="overflow-hidden">
        {rows.length===0 ? <EmptyState icon={Wallet} title="No payslips yet" hint="Add employees first." /> : (
          <div className="overflow-x-auto"><table className="min-w-full text-sm">
            <thead className="bg-cream-100 text-left text-[11px] font-semibold uppercase tracking-widest text-teal-800/70">
              <tr><th className="px-5 py-3">Employee</th><th className="px-5 py-3">Month</th><th className="px-5 py-3">Basic</th><th className="px-5 py-3">+/-</th><th className="px-5 py-3">Net</th><th className="px-5 py-3">Paid</th><th className="px-5 py-3 text-right">Actions</th></tr>
            </thead><tbody className="divide-y divide-teal-800/5">
              {rows.map((r)=>{ const emp = emps.find(e=>e._id===r.employeeId); return (
                <tr key={r._id}>
                  <td className="px-5 py-3"><div className="font-semibold">{emp?.fullName||"—"}</div><div className="text-xs text-teal-800/60">{emp?.position}</div></td>
                  <td className="px-5 py-3">{r.payMonth}</td>
                  <td className="px-5 py-3">{rwf(r.basicSalary)}</td>
                  <td className="px-5 py-3 text-xs">+{rwf(r.allowance)}<div className="text-red-600">-{rwf(r.deduction)}</div></td>
                  <td className="px-5 py-3 font-semibold">{rwf(r.totalSalary)}</td>
                  <td className="px-5 py-3"><Badge tone={r.paymentDate?"success":"muted"}>{r.paymentDate?fmtDate(r.paymentDate):"Pending"}</Badge></td>
                  <td className="px-5 py-3 text-right">
                    <button onClick={()=>print(r)} className="rounded-lg p-2 text-teal-700 hover:bg-cream-100"><Printer className="h-4 w-4"/></button>
                    <button onClick={()=>openEdit(r)} className="rounded-lg p-2 text-teal-700 hover:bg-cream-100"><Pencil className="h-4 w-4"/></button>
                    <button onClick={()=>remove(r)} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4"/></button>
                  </td>
                </tr>
              );})}
            </tbody></table></div>
        )}
      </Card>

      <Modal open={open} onClose={()=>setOpen(false)} title={editing?"Edit payslip":"New payslip"}
        footer={<><Button variant="ghost" onClick={()=>setOpen(false)}>Cancel</Button><Button onClick={submit} loading={saving}>Save</Button></>}>
        <form onSubmit={submit} className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <label className="md:col-span-2"><span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-teal-800/70">Employee</span>
            <select required value={form.employeeId||""} onChange={(e)=>pickEmp(e.target.value)} className="h-11 w-full rounded-xl border border-teal-800/15 bg-white px-3 text-sm">
              <option value="">— Select —</option>{emps.map(e=><option key={e._id} value={e._id}>{e.fullName} · {e.position||"—"}</option>)}
            </select>
          </label>
          <Input label="Month (YYYY-MM)" required value={form.payMonth||""} onChange={(e)=>setForm({...form,payMonth:e.target.value})}/>
          <Input label="Payment date" type="date" value={form.paymentDate||""} onChange={(e)=>setForm({...form,paymentDate:e.target.value})}/>
          <Input label="Basic salary" type="number" value={form.basicSalary||0} onChange={(e)=>setForm({...form,basicSalary:Number(e.target.value)})}/>
          <Input label="Allowance" type="number" value={form.allowance||0} onChange={(e)=>setForm({...form,allowance:Number(e.target.value)})}/>
          <Input label="Deduction" type="number" value={form.deduction||0} onChange={(e)=>setForm({...form,deduction:Number(e.target.value)})}/>
          <div className="rounded-xl bg-cream-100 px-4 py-3"><div className="text-[11px] uppercase tracking-widest text-teal-800/60">Net pay</div>
            <div className="font-display text-2xl font-bold">{rwf(Number(form.basicSalary||0)+Number(form.allowance||0)-Number(form.deduction||0))}</div></div>
        </form>
      </Modal>
    </div>
  );
}
