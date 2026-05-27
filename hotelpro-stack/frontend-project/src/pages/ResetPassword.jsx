import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import AuthShell from "../components/AuthShell.jsx";
import { Button, Input } from "../components/ui.jsx";
import api from "../lib/api.js";

export default function ResetPassword() {
  const [sp] = useSearchParams();
  const nav = useNavigate();
  const [form, setForm] = useState({ token: sp.get("token") || "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      await api.post("/auth/reset-password", form);
      toast.success("Password updated — sign in"); nav("/login");
    } catch (err) { toast.error(err?.response?.data?.error || "Reset failed"); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Set a new password" subtitle="Paste your reset token and choose a new password."
      footer={<Link to="/login" className="font-semibold text-gold-400 underline-offset-4 hover:underline">Back to sign in</Link>}>
      <form onSubmit={submit} className="space-y-4">
        <Input label="Reset token" theme="dark" required value={form.token} onChange={(e) => setForm({ ...form, token: e.target.value })} />
        <Input label="New password" type="password" theme="dark" minLength={6} required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <Button type="submit" loading={loading} className="w-full" size="lg">Update password</Button>
      </form>
    </AuthShell>
  );
}
