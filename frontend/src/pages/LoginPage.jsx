import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { httpRequest } from "../api/httpClient";

export default function LoginPage() {
  const navigate       = useNavigate();
  const location       = useLocation();
  const justRegistered = location.state?.registered === true;

  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await httpRequest("/auth/login", {
        method: "POST",
        body: { email: email.trim().toLowerCase(), password }
      });
      localStorage.setItem("portalUserEmail", data.email);
      if (data.fullName) localStorage.setItem("portalUserName", data.fullName);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Unable to reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex font-body">

      {/* Left panel — teal hero */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 relative overflow-hidden" style={{ background: "#0d9488" }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 70% 30%, rgba(255,255,255,0.12) 0%, transparent 60%), radial-gradient(circle at 20% 80%, rgba(249,115,22,0.22) 0%, transparent 50%)" }} />

        <div className="relative flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.2)" }}>
            <span className="material-symbols-outlined text-white" style={{ fontSize: 20 }}>domain</span>
          </div>
          <span className="font-headline font-bold text-white text-xl">Dyna Estate</span>
        </div>

        <div className="relative">
          <h2 className="font-headline font-extrabold text-white text-4xl leading-tight mb-4">
            Your next<br />home is waiting.
          </h2>
          <p className="text-sm leading-relaxed max-w-xs" style={{ color: "rgba(255,255,255,0.75)" }}>
            Browse premium listings, schedule site visits, and manage everything from one clean dashboard.
          </p>
          <div className="mt-8 flex gap-8">
            {[["500+","Listings"],["98%","Satisfaction"],["10yr","Experience"]].map(([n, l]) => (
              <div key={l}>
                <p className="font-headline font-extrabold text-white text-2xl">{n}</p>
                <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.60)" }}>{l}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-xs" style={{ color: "rgba(255,255,255,0.35)" }}>© 2025 Dyna Estate. All rights reserved.</p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 lg:max-w-md flex items-center justify-center bg-slate-50 px-6 py-12">
        <div className="w-full max-w-sm animate-fade-up">

          {/* Mobile brand */}
          <div className="flex lg:hidden items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-teal-600 flex items-center justify-center">
              <span className="material-symbols-outlined text-white" style={{ fontSize: 17 }}>domain</span>
            </div>
            <span className="font-headline font-bold text-slate-900 text-lg">Dyna Estate</span>
          </div>

          <p className="eyebrow mb-2">Welcome back</p>
          <h1 className="font-headline font-extrabold text-2xl text-slate-900 mb-1">Sign in</h1>
          <p className="text-sm text-slate-500 mb-7">Enter your credentials to continue.</p>

          {justRegistered && (
            <div className="alert-success mb-5">
              <span className="material-symbols-outlined text-base">check_circle</span>
              Account created — please sign in.
            </div>
          )}

          {error && (
            <div className="alert-error mb-5">
              <span className="material-symbols-outlined text-base">error</span>
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="login-email">Email</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400" style={{ fontSize: 17 }}>mail</span>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="input-field pl-9"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5" htmlFor="login-password">Password</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-400" style={{ fontSize: 17 }}>lock</span>
                <input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="input-field pl-9"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3 gap-2 mt-2">
              {loading
                ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in…</>
                : "Sign In"
              }
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-6">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-teal-600 font-semibold hover:underline">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
