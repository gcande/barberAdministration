import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { isSupabaseConfigured, supabase } from "../lib/supabase";

export default function ProtectedRoute({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      return undefined;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loading) {
    return <div className="min-h-screen bg-background text-text grid place-items-center">Cargando...</div>;
  }

  if (!isSupabaseConfigured || !session) {
    return <Navigate to="/admin/login" replace />;
  }

  if (session.user?.app_metadata?.role !== "admin") {
    return (
      <div className="min-h-screen bg-background text-text grid place-items-center px-6">
        <div className="max-w-md bg-surface border border-cta/10 p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Acceso restringido</h1>
          <p className="text-muted mb-6">
            Tu usuario inicio sesion, pero no tiene permisos de administrador.
          </p>
          <button type="button" onClick={() => supabase.auth.signOut()} className="btn-primary">
            Cerrar sesion
          </button>
        </div>
      </div>
    );
  }

  return children;
}
