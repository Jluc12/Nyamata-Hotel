import { useEffect, useState } from "react";
import { UserCircle, Save } from "lucide-react";
import toast from "react-hot-toast";
import api from "../lib/api.js";
import { Button, Card, Input } from "../components/ui.jsx";
import { useAuth } from "../lib/auth.jsx";
import { validateForm, formatPhone } from "../lib/validate.js";

export default function Profile() {
  const { user, refresh } = useAuth();
  const [form, setForm] = useState({ fullName:"", phone:"", position:"", branch:"" });
  const [errs, setErrs] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/profile").then(({ data }) => setForm({
      fullName: data.fullName||"", phone: data.phone||"", position: data.position||"", branch: data.branch||"",
    }));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const e2 = validateForm([
      { key: "fullName", label: "Full name", rules: { name: true } },
      { key: "phone", label: "Phone", rules: { phone: true } },
    ], form);
    setErrs(e2);
    if (Object.keys(e2).length) return;
    setSaving(true);
    try { await api.put("/profile", { ...form, phone: formatPhone(form.phone) }); await refresh(); toast.success("Profile updated"); }
    catch { toast.error("Update failed"); }
    finally { setSaving(false); }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-teal-900 shadow-gold"><UserCircle className="h-5 w-5"/></div>
        <div><h2 className="font-display text-2xl font-semibold">My profile</h2><p className="text-sm text-teal-800/60">{user?.email}</p></div>
      </div>
      <Card className="p-6">
        <form onSubmit={submit} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Input label="Full name" value={form.fullName} error={errs.fullName} onChange={(e)=>setForm({...form,fullName:e.target.value})}/>
          <Input label="Phone" value={form.phone} error={errs.phone} onChange={(e)=>setForm({...form,phone:e.target.value})} placeholder="07XXXXXXXX"/>
          <Input label="Position" value={form.position} onChange={(e)=>setForm({...form,position:e.target.value})}/>
          <Input label="Branch" value={form.branch} onChange={(e)=>setForm({...form,branch:e.target.value})}/>
          <div className="md:col-span-2 flex justify-end">
            <Button type="submit" loading={saving}><Save className="h-4 w-4"/> Save changes</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
