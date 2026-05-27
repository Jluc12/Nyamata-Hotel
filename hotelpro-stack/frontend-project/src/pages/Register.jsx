import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthShell from "../components/AuthShell.jsx";
import { Button, Input } from "../components/ui.jsx";
import { useAuth } from "../lib/auth.jsx";
import { validateForm, formatPhone } from "../lib/validate.js";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", position: "", branch: "Kigali", password: "" });
  const [errs, setErrs] = useState({});
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const e2 = validateForm([
      { key: "fullName", label: "Full name", rules: { required: true, name: true } },
      { key: "email", label: "Email", rules: { required: true } },
      { key: "phone", label: "Phone", rules: { phone: true } },
      { key: "password", label: "Password", rules: { required: true } },
    ], form);
    setErrs(e2);
    if (Object.keys(e2).length) return;
    setLoading(true);
    try {
      await register({ ...form, phone: formatPhone(form.phone) });
      toast.success("Workspace created"); nav("/app/dashboard");
    } catch (err) { toast.error(err?.response?.data?.error || "Sign-up failed"); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Create your workspace" subtitle="Your data is fully isolated per account."
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-gold-400 underline-offset-4 hover:underline">Sign in</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <Input label="Full name" theme="dark" required value={form.fullName} error={errs.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Email" type="email" theme="dark" required value={form.email} error={errs.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Phone" theme="dark" value={form.phone} error={errs.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="07XXXXXXXX" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Position" theme="dark" placeholder="Manager" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} />
          <Input label="Branch" theme="dark" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} />
        </div>
        <Input label="Password" type="password" theme="dark" minLength={6} required value={form.password} error={errs.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <Button type="submit" loading={loading} className="w-full" size="lg">Create workspace</Button>
      </form>
    </AuthShell>
  );
}
