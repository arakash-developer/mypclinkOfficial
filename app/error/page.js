"use client";

import { useEffect, useState } from "react";

const RELAY_URL = process.env.NEXT_PUBLIC_RELAY_URL || "https://mypclinkss.onrender.com";
const KEY_STORAGE = "mypclink_admin_key";

export default function ErrorsPage() {
  const [adminKey, setAdminKey] = useState("");
  const [keyInput, setKeyInput] = useState("");
  const [errors, setErrors] = useState(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    // Reading localStorage requires an effect (client-only API); this is the
    // standard pattern for hydrating client state from it on mount.
    const stored = localStorage.getItem(KEY_STORAGE);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored) setAdminKey(stored);
  }, []);

  useEffect(() => {
    if (adminKey) load(adminKey);
  }, [adminKey]);

  async function load(key) {
    setLoadError("");
    try {
      const res = await fetch(`${RELAY_URL}/errors`, {
        headers: { "x-admin-key": key },
      });
      if (!res.ok) throw new Error(res.status === 401 ? "Invalid admin key" : `Request failed (${res.status})`);
      setErrors(await res.json());
    } catch (err) {
      setLoadError(err.message);
      setErrors(null);
    }
  }

  function saveKey(e) {
    e.preventDefault();
    localStorage.setItem(KEY_STORAGE, keyInput);
    setAdminKey(keyInput);
  }

  async function deleteOne(id) {
    await fetch(`${RELAY_URL}/errors/${id}`, { method: "DELETE", headers: { "x-admin-key": adminKey } });
    setErrors((prev) => prev.filter((e) => e._id !== id));
  }

  async function clearAll() {
    if (!confirm("Delete all errors?")) return;
    await fetch(`${RELAY_URL}/errors`, { method: "DELETE", headers: { "x-admin-key": adminKey } });
    setErrors([]);
  }

  if (!adminKey) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-slate-100">
        <form onSubmit={saveKey} className="w-full max-w-sm space-y-4">
          <h1 className="text-xl font-semibold">Admin key required</h1>
          <input
            type="password"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="RELEASE_ADMIN_KEY"
            className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none focus:border-blue-500"
          />
          <button type="submit" className="w-full rounded-lg bg-blue-600 py-2 text-sm font-semibold hover:bg-blue-500">
            Continue
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-12 text-slate-100">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Errors {errors ? `(${errors.length})` : ""}</h1>
          <div className="flex gap-3">
            <button onClick={() => load(adminKey)} className="rounded-lg bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20">
              Refresh
            </button>
            <button onClick={clearAll} className="rounded-lg bg-red-600/80 px-3 py-1.5 text-sm hover:bg-red-600">
              Clear all
            </button>
            <button
              onClick={() => { localStorage.removeItem(KEY_STORAGE); setAdminKey(""); setKeyInput(""); }}
              className="rounded-lg bg-white/10 px-3 py-1.5 text-sm hover:bg-white/20"
            >
              Sign out
            </button>
          </div>
        </div>

        {loadError && <p className="mb-4 text-sm text-red-400">{loadError}</p>}

        {errors?.length === 0 && <p className="text-sm text-slate-400">No errors logged.</p>}

        <div className="space-y-2">
          {errors?.map((err) => (
            <div key={err._id} className="flex items-start justify-between gap-4 rounded-lg border border-white/10 bg-white/5 p-4">
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2 text-xs text-slate-400">
                  <span className={`rounded px-1.5 py-0.5 font-semibold uppercase ${err.source === "desktop" ? "bg-blue-500/20 text-blue-300" : "bg-emerald-500/20 text-emerald-300"}`}>
                    {err.source}
                  </span>
                  <span className={err.level === "error" ? "text-red-400" : "text-amber-400"}>{err.level}</span>
                  <span>{new Date(err.createdAt).toLocaleString()}</span>
                </div>
                <p className="break-words font-mono text-sm text-slate-200">{err.message}</p>
              </div>
              <button onClick={() => deleteOne(err._id)} className="shrink-0 rounded-lg bg-white/10 px-2 py-1 text-xs hover:bg-white/20">
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
