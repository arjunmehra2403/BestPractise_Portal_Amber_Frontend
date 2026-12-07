"use client";
import { useState } from "react";
import { useCreateUserMutation } from "@/store/api/adminApi";
import { run } from "@/lib/notify";

const EMPTY = { name: "", email: "", password: "", role: "user" };

const Icon = ({ d, className = "h-4 w-4" }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

const USER_PLUS =
  "M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M8.5 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6";
const EYE =
  "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z";
const EYE_OFF =
  "M3 3l18 18M10.6 6.1A9.8 9.8 0 0112 6c6.5 0 10 6 10 6a17 17 0 01-3.2 3.8M6.6 6.7C3.7 8.5 2 12 2 12s3.5 6 10 6c1.5 0 2.8-.3 4-.8";

export default function CreateUserForm() {
  const [form, setForm] = useState(EMPTY);
  const [showPassword, setShowPassword] = useState(false);
  const [create, { isLoading }] = useCreateUserMutation();
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await run(create(form), "User created");
    if (ok) setForm(EMPTY);
  };

  const pwd = form.password;
  const rules = [
    { label: "10+ chars", met: pwd.length >= 10 },
    { label: "Uppercase", met: /[A-Z]/.test(pwd) },
    { label: "Lowercase", met: /[a-z]/.test(pwd) },
    { label: "Number", met: /\d/.test(pwd) },
    { label: "Symbol", met: /[^A-Za-z0-9]/.test(pwd) },
  ];

  const field =
    "w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100/80";

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm"
    >
      {/* Header */}
      <div className="border-b border-slate-100 bg-gradient-to-r from-emerald-50/70 via-white to-slate-50/60 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-600 text-white shadow-sm shadow-emerald-600/20">
            <Icon d={USER_PLUS} />
          </div>
          <div>
            <h3 className="text-base font-bold tracking-tight text-slate-900">
              Create user
            </h3>
            <p className="text-xs text-slate-500">
              Add a new portal account with role access
            </p>
          </div>
        </div>
      </div>

      {/* Form Body */}
      <div className="space-y-4 p-5">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Full name
          </span>
          <input
            className={field}
            placeholder="e.g. Aarav Sharma"
            required
            value={form.name}
            onChange={set("name")}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Work email
          </span>
          <input
            className={field}
            type="email"
            placeholder="email@ambergroupindia.com"
            required
            value={form.email}
            onChange={set("email")}
          />
        </label>

        <div>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
              password
            </span>
            <div className="relative">
              <input
                className={`${field} pr-10`}
                type={showPassword ? "text" : "password"}
                placeholder="Enter strong password"
                required
                value={form.password}
                onChange={set("password")}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <Icon d={showPassword ? EYE_OFF : EYE} />
              </button>
            </div>
          </label>

          {/* Live Password Rule Indicators */}
          <div className="mt-2 flex flex-wrap gap-1.5">
            {rules.map((r) => (
              <span
                key={r.label}
                className={`rounded-md px-2 py-0.5 text-[11px] font-medium transition ${
                  r.met
                    ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                    : "bg-slate-100 text-slate-500"
                }`}
              >
                {r.met ? "✓ " : ""}
                {r.label}
              </span>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-600">
            Account role
          </span>
          <select className={field} value={form.role} onChange={set("role")}>
            <option className="bg-white text-slate-800" value="user">
              User — Standard Portal Access
            </option>
            <option className="bg-white text-slate-800" value="admin">
              Admin — Full Management Access
            </option>
          </select>
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/35 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {isLoading ? "Creating…" : "Create user"}
        </button>
      </div>
    </form>
  );
}
