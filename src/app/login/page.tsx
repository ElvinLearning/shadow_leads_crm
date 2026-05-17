"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !password) return;
    localStorage.setItem("cozy_client_auth", "true");
    localStorage.setItem("cozy_client_email", email);
    router.push("/portal");
  }

  return (
    <main className="min-h-screen grid place-items-center px-6">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-black/30 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-200/80">Cozy Digital</p>
        <h1 className="mt-2 text-2xl font-semibold">Cozy Digital Client Login</h1>
        <p className="mt-1 text-sm text-zinc-300">This login is only for Cozy Digital clients to access subscriptions and growth tools.</p>
        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <input className="input" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="btn btn-primary w-full" type="submit">Log In</button>
        </form>
      </div>
    </main>
  );
}
