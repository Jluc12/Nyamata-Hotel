import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import AuthShell from "../components/AuthShell.jsx";
import { Button, Input } from "../components/ui.jsx";
import api from "../lib/api.js";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState("");

  const submit = async (e) => {
    e.preventDefault(); setLoading(true);
    try {
      const { data } = await api.post("/auth/forgot-password", { email });
      if (data.resetToken) setToken(data.resetToken);
      toast.success("Reset link generated");
    } catch { toast.error("Could not start reset"); }
    finally { setLoading(false); }
  };

  return (
    <AuthShell title="Reset password" subtitle="Enter your email and we'll create a reset token."
      footer={<Link to="/login" className="font-semibold text-gold-400 underline-offset-4 hover:underline">Back to sign in</Link>}>
      <form onSubmit={submit} className="space-y-4">
        <Input label="Email" type="email" theme="dark" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button type="submit" loading={loading} className="w-full" size="lg">Send reset token</Button>
      </form>
      {token && (
        <div className="mt-6 rounded-xl border border-gold-500/30 bg-teal-900/60 p-4 text-xs backdrop-blur-sm">
          <div className="mb-1 font-semibold text-gold-400">Dev reset token (copy this)</div>
          <code className="block break-all text-cream-50/80">{token}</code>
          <Link to={`/reset-password?token=${token}`} className="mt-2 inline-block font-semibold text-gold-500">Open reset page →</Link>
        </div>
      )}
    </AuthShell>
  );
}
