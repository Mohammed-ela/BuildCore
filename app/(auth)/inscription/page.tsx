"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function InscriptionPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }

    setLoading(true);
    const supabase = createClient();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push("/tableau-de-bord");
    router.refresh();
  }

  return (
    <div
      className="rounded-2xl p-8"
      style={{ background: "#201f1f", border: "1px solid #4a4455" }}
    >
      <h2
        className="text-xl font-semibold mb-6"
        style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}
      >
        Créer un compte
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: "#ccc3d8" }}>
            Prénom
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            placeholder="Alex"
            className="rounded-lg px-3 py-2.5 text-sm outline-none"
            style={{ background: "#2a2a2a", border: "1px solid #4a4455", color: "#e5e2e1" }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: "#ccc3d8" }}>
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="toi@example.com"
            className="rounded-lg px-3 py-2.5 text-sm outline-none"
            style={{ background: "#2a2a2a", border: "1px solid #4a4455", color: "#e5e2e1" }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium" style={{ color: "#ccc3d8" }}>
            Mot de passe
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            className="rounded-lg px-3 py-2.5 text-sm outline-none"
            style={{ background: "#2a2a2a", border: "1px solid #4a4455", color: "#e5e2e1" }}
          />
        </div>

        {error && (
          <p className="text-sm rounded-lg px-3 py-2" style={{ background: "#93000a22", color: "#ffb4ab" }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 rounded-lg py-2.5 text-sm font-semibold transition-opacity disabled:opacity-60"
          style={{ background: "#7c3aed", color: "#ede0ff" }}
        >
          {loading ? "Création…" : "Créer mon compte"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm" style={{ color: "#958da1" }}>
        Déjà un compte ?{" "}
        <Link href="/connexion" className="font-medium" style={{ color: "#d2bbff" }}>
          Se connecter
        </Link>
      </p>
    </div>
  );
}
