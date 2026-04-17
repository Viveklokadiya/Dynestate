import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { httpRequest } from "../api/httpClient";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const justRegistered = location.state?.registered === true;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
    } catch (requestError) {
      setError(requestError.message || "Unable to reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen w-full flex overflow-hidden font-body">
      {/* ── Left panel: brand + hero ── */}
      <div className="hidden lg:flex lg:w-3/5 xl:w-2/3 relative h-screen">
        <div className="absolute inset-0 z-0 bg-primary" />
        <div
          className="absolute inset-0 z-0"
          style={{ background: "radial-gradient(circle at center, transparent 0%, #00081e 100%)" }}
        />
        <div className="relative z-10 p-16 flex flex-col justify-between w-full">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded flex items-center justify-center" style={{ background: "#e9c176" }}>
              <span className="material-symbols-outlined text-primary text-lg">domain</span>
            </div>
            <span className="text-white font-headline font-black text-2xl tracking-widest uppercase">
              Dyna Estate
            </span>
          </div>

          {/* Hero copy */}
          <div className="max-w-2xl">
            <h1 className="text-white font-headline text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              Architecture is the{" "}
              <span style={{ color: "#e9c176" }}>learned game</span> of volumes.
            </h1>
            <p className="text-primary-fixed-dim text-xl font-medium leading-relaxed opacity-90">
              Access your exclusive real estate portfolio, manage high-value site visits, and track investments
              with the precision of a digital concierge.
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <span className="font-headline font-bold text-3xl" style={{ color: "#e9c176" }}>4.8k+</span>
              <span className="text-on-primary-container text-sm font-label tracking-wide uppercase">
                Curated Listings
              </span>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="flex flex-col">
              <span className="font-headline font-bold text-3xl" style={{ color: "#e9c176" }}>$2.4B</span>
              <span className="text-on-primary-container text-sm font-label tracking-wide uppercase">
                Managed Assets
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right panel: login form ── */}
      <div className="w-full lg:w-2/5 xl:w-1/3 bg-white flex flex-col px-8 lg:px-16 justify-center relative shadow-2xl z-20">
        {/* Mobile logo */}
        <div className="lg:hidden absolute top-10 left-8 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <span className="material-symbols-outlined text-white text-base">domain</span>
          </div>
          <span className="text-primary font-headline font-black text-lg tracking-widest uppercase">
            Dyna Estate
          </span>
        </div>

        <div className="w-full max-w-sm mx-auto">
          <header className="mb-10">
            <h2 className="text-primary font-headline text-3xl font-extrabold mb-2">Welcome Back</h2>
            <p className="text-on-surface-variant text-base">
              Sign in to your Customer portal to manage your properties.
            </p>
          </header>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Registration success banner */}
            {justRegistered ? (
              <div className="flex items-center gap-2 bg-secondary/10 text-secondary text-sm rounded-lg px-4 py-3">
                <span className="material-symbols-outlined text-base shrink-0">check_circle</span>
                Account created! Please sign in with your new credentials.
              </div>
            ) : null}
            {/* Email */}
            <div className="space-y-2">
              <label
                className="text-on-surface font-label text-xs font-bold tracking-widest uppercase"
                htmlFor="email"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline text-lg">mail</span>
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="name@luxury-living.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-surface-container-high border-0 rounded-lg py-4 pl-12 pr-4 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30 focus:bg-white transition-all duration-200"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <label
                  className="text-on-surface font-label text-xs font-bold tracking-widest uppercase"
                  htmlFor="password"
                >
                  Password
                </label>
                <a className="text-on-surface-variant text-xs font-semibold hover:text-primary transition-colors" href="#">
                  Forgot Password?
                </a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline text-lg">lock</span>
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-surface-container-high border-0 rounded-lg py-4 pl-12 pr-4 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30 focus:bg-white transition-all duration-200"
                />
              </div>
            </div>

            {/* Remember me */}
            <div className="flex items-center gap-3 pt-2">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 accent-secondary rounded"
              />
              <label className="text-on-surface-variant text-sm" htmlFor="remember">
                Keep me logged in on this device
              </label>
            </div>

            {/* Error */}
            {error ? (
              <div className="flex items-center gap-2 bg-error-container text-on-error-container text-sm rounded-lg px-4 py-3">
                <span className="material-symbols-outlined text-base shrink-0">error</span>
                {error}
              </div>
            ) : null}

            {/* Submit */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white font-headline font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all duration-150 shadow-lg disabled:opacity-60"
              >
                {loading ? "Signing in…" : "Login to Portal"}
                {!loading && <span className="material-symbols-outlined text-lg">arrow_forward</span>}
              </button>
            </div>
          </form>

          <div className="mt-12 pt-8 border-t border-surface-container-high">
            <p className="text-center text-on-surface-variant text-sm">
              Don&apos;t have an account?{" "}
              <Link className="text-primary font-bold hover:underline underline-offset-4" to="/register">
                Create Account
              </Link>
            </p>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex justify-center gap-6">
            <div className="flex items-center gap-2 opacity-40">
              <span className="material-symbols-outlined text-lg">verified_user</span>
              <span className="text-[10px] font-label font-bold tracking-widest uppercase">Secure AES-256</span>
            </div>
            <div className="flex items-center gap-2 opacity-40">
              <span className="material-symbols-outlined text-lg">shield</span>
              <span className="text-[10px] font-label font-bold tracking-widest uppercase">SSL Protected</span>
            </div>
          </div>
        </div>

        <footer className="absolute bottom-8 left-0 w-full text-center px-8">
          <p className="text-[10px] text-outline font-label uppercase tracking-widest">
            © 2024 Dyna Estate. All Rights Reserved. Premium Real Estate Management.
          </p>
        </footer>
      </div>
    </main>
  );
}
