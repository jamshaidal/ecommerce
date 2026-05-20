"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: formData.get("email"),
        password: formData.get("password"),
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = (await response.json().catch(() => null)) as { error?: string } | null;

    if (!response.ok) {
      setError(data?.error || "Invalid credentials");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form
      action={async (formData) => {
        await handleSubmit(formData);
      }}
      className="glass mx-auto w-full max-w-md rounded-[2rem] p-8"
    >
      <p className="text-xs uppercase tracking-[0.24em] text-muted">Admin portal</p>
      <h1 className="mt-2 text-3xl font-semibold">Sign in</h1>
      <p className="mt-3 text-sm text-muted">Use the admin credentials configured in your environment and seeded into MongoDB.</p>
      <div className="mt-8 grid gap-4">
        <input className="input" name="email" type="email" placeholder="admin@example.com" required />
        <input className="input" name="password" type="password" placeholder="Your password" required />
      </div>
      {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
      <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
        {loading ? "Signing in..." : "Login"}
      </button>
    </form>
  );
}
