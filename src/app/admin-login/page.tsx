"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (res.ok) {
      router.push("/admin/shlokas");
    } else {
      const data = await res.json();
      setError(data.error || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-surface-container-lowest flex items-center justify-center p-4">
      <div className="bg-surface-container-high p-8 rounded-xl shadow-xl max-w-sm w-full border border-outline-variant sacred-glow">
        <h1 className="font-headline-lg text-headline-lg mb-6 text-center text-primary">Admin Access</h1>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="font-label-md text-on-surface mb-2 block">Password</label>
            <input
              type="password"
              className="w-full px-4 py-2 rounded bg-surface-container border border-outline focus:border-secondary focus:ring-1 focus:ring-secondary transition-all outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
            />
          </div>
          {error && <p className="text-error text-sm">{error}</p>}
          <button
            type="submit"
            className="w-full bg-secondary text-on-secondary py-2 rounded font-label-md hover:opacity-90 transition-opacity mt-2 shadow-md"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
