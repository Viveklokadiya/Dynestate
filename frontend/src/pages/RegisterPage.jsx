import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { httpRequest } from "../api/httpClient";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName]   = useState("");
  const [email, setEmail]         = useState("");
  const [password, setPassword]   = useState("");
  const [confirm, setConfirm]     = useState("");
  const [error, setError]         = useState("");
  const [loading, setLoading]     = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (password.length < 8) { setError("Password must be at least 8 characters."); return; }
    if (password !== confirm) { setError("Passwords do not match."); return; }
    setLoading(true);
    try {
      await httpRequest("/auth/register", {
        method: "POST",
        body: { fullName: fullName.trim(), email: email.trim().toLowerCase(), password }
      });
      navigate("/login", { state: { registered: true } });
    } catch (err) {
      setError(err.message || "Unable to reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12 font-body">
      <div className="w-full max-w-sm animate-fade-up">

        {/* Brand */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl bg-teal-600 flex items-center justify-center" style={{ boxShadow: "0 4px 16px rgba(13,148,136,0.30)" }}>
            <span className="material-symbols-outlined text-white" style={{ fontSize: 20 }}>domain</span>
          </div>
          <span className="font-headline font-bold text-slate-900 text-xl">Dyna Estate</span>
        </div>

        <div className="card px-7 py-8">
          <p className="eyebrow text-center mb-2">Get started</p>
          <h1 className="font-headline font-extrabold text-2xl text-slate-900 text-center mb-1">Create Account</h1>
          <p className="text-sm text-slate-500 text-center mb-7">Fill in your details to join.</p>

          {error && (
            <div className="alert-error mb-5">
              <span className="material-symbols-outlined text-base">error</span>
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Full name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="reg-name">Full Name</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400" style={{ fontSize: 16 }}>person</span>
                <input id="reg-name" type="text" required autoComplete="name" placeholder="Jane Smith"
                  value={fullName} onChange={e => setFullName(e.target.value)} className="input-field pl-9" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="reg-email">Email</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400" style={{ fontSize: 16 }}>mail</span>
                <input id="reg-email" type="email" required autoComplete="email" placeholder="you@example.com"
                  value={email} onChange={e => setEmail(e.target.value)} className="input-field pl-9" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="reg-pw">Password</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400" style={{ fontSize: 16 }}>lock</span>
                <input id="reg-pw" type="password" required autoComplete="new-password" placeholder="Min. 8 characters"
                  value={password} onChange={e => setPassword(e.target.value)} className="input-field pl-9" />
              </div>
            </div>

            {/* Confirm */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="reg-confirm">Confirm Password</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400" style={{ fontSize: 16 }}>lock_reset</span>
                <input id="reg-confirm" type="password" required autoComplete="new-password" placeholder="Repeat password"
                  value={confirm} onChange={e => setConfirm(e.target.value)} className="input-field pl-9" />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 gap-2 mt-2">
              {loading
                ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating account…</>
                : "Create Account"
              }
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-slate-500 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-teal-600 font-semibold hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
