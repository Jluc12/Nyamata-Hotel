import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import AuthShell from "../components/AuthShell.jsx";
import { Button, Input } from "../components/ui.jsx";
import { useAuth } from "../lib/auth.jsx";

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success("Welcome back"); nav("/app/dashboard");
    } catch (err) { toast.error(err?.response?.data?.error || "Login failed"); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to access your hospitality workspace."
      footer={<>Don't have an account? <Link to="/register" className="font-semibold text-gold-400 underline-offset-4 hover:underline">Register</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <Input label="Email" type="email" theme="dark" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@hotelpro.rw" />
        <Input label="Password" type="password" theme="dark" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
        <div className="flex justify-end">
          <Link to="/forgot-password" className="text-xs font-semibold text-gold-500 hover:text-gold-400">Forgot password?</Link>
        </div>
        <Button type="submit" loading={loading} className="w-full" size="lg">Sign in</Button>
      </form>
    </AuthShell>
  );
}
