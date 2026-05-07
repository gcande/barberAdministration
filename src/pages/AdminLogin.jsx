import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Lock, Scissors } from "lucide-react";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [session, setSession] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
  }, []);

  if (session) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    if (!isSupabaseConfigured) {
      setError("Configura VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY antes de iniciar sesion.");
      setLoading(false);
      return;
    }

    const { error: loginError } = await supabase.auth.signInWithPassword(form);

    if (loginError) {
      setError(loginError.message);
      setLoading(false);
      return;
    }

    navigate("/admin");
  };

  return (
    <main className="min-h-screen bg-background text-text grid place-items-center px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-surface border border-cta/10 p-8 shadow-soft">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-cta rounded-md">
            <Scissors className="text-black" size={24} />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Panel administrativo</p>
            <h1 className="text-3xl font-bold">Royal Gentlemen</h1>
          </div>
        </div>

        <div className="space-y-5">
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              className="mt-2 w-full p-4 bg-secondary/10 border border-cta/8 text-text focus:border-cta outline-none"
              required
            />
          </label>

          <label className="block">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">Password</span>
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              className="mt-2 w-full p-4 bg-secondary/10 border border-cta/8 text-text focus:border-cta outline-none"
              required
            />
          </label>
        </div>

        {error && <p className="mt-5 text-sm text-cta">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full mt-8 flex items-center justify-center gap-2 disabled:opacity-60"
        >
          <Lock size={16} /> {loading ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </main>
  );
}
