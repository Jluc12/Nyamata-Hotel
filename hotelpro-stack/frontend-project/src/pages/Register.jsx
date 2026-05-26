import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthShell from "../components/AuthShell.jsx";
import { Button, Input } from "../components/ui.jsx";
import { useAuth } from "../lib/auth.jsx";

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", position: "", branch: "Kigali", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      await register(form);
      toast.success("Workspace created"); nav("/app/dashboard");
    } catch (err) { toast.error(err?.response?.data?.error || "Sign-up failed"); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Create your workspace" subtitle="Your data is fully isolated per account."
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-teal-900 underline-offset-4 hover:underline">Sign in</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <Input label="Full name" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
        <div className="grid grid-cols-2 gap-3">
          <Input label="Email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Input label="Position" placeholder="Manager" value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} />
          <Input label="Branch" value={form.branch} onChange={(e) => setForm({ ...form, branch: e.target.value })} />
        </div>
        <Input label="Password" type="password" minLength={6} required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <Button type="submit" loading={loading} className="w-full" size="lg">Create workspace</Button>
      </form>
    </AuthShell>
  );
}
