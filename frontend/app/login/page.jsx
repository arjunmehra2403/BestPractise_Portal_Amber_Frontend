"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useLoginMutation } from "@/store/api/authApi";
import { homeFor } from "@/hooks/useAuthGuard";
import { run } from "@/lib/notify";

const STEPS = [
  {
    no: "01",
    title: "Submit",
    text: "Document your improvement with plan details and a supporting file.",
  },
  {
    no: "02",
    title: "Review",
    text: "Every practice is validated and approved before it is published.",
  },
  {
    no: "03",
    title: "Replicate",
    text: "Teams adopt it with a plant, target date and clear ownership.",
  },
];
const CATEGORIES = [
  "Productivity Improvement",
  "Quality Improvement",
  "NVA Reduction",
];
const PLANTS = ["DDN4", "DDN5", "DDN6"];

const Icon = ({ d, className = "h-5 w-5" }) => (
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
const MAIL = "M4 6h16v12H4zM4 7l8 6 8-6";
const LOCK = "M6 11h12v9H6zM8 11V8a4 4 0 018 0v3";
const EYE =
  "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z";
const EYE_OFF =
  "M3 3l18 18M10.6 6.1A9.8 9.8 0 0112 6c6.5 0 10 6 10 6a17 17 0 01-3.2 3.800M6.6 6.700C3.7 8.5 2 12 2 12s3.5 6 10 6c1.5 0 2.8-.3 4-.8";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [login, { isLoading }] = useLoginMutation();
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = await run(login(form), "Welcome back!");
    if (user) router.replace(homeFor(user.role));
  };

  const field =
    "w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100";

  return (
    <main className="grid min-h-screen bg-white text-slate-800 lg:grid-cols-[1.15fr_1fr]">
      <style>{`
        @keyframes bp-up { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        @keyframes bp-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes bp-drift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(22px,-18px) scale(1.08); } }
        @keyframes bp-spin { to { transform: rotate(360deg); } }
        @keyframes bp-line {
  from {
    transform: scaleY(0);
    opacity: 0;
  }
  to {
    transform: scaleY(1);
    opacity: 1;
  }
}

@keyframes bp-step {
  0% {
    opacity: 0;
    transform: translateX(-18px) translateY(8px);
  }
  100% {
    opacity: 1;
    transform: translateX(0) translateY(0);
  }
}

@keyframes bp-step-glow {
  0%, 100% {
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  }
  50% {
    box-shadow: 0 5px 20px rgba(16, 185, 129, 0.12);
  }
}

.bp-step {
  opacity: 0;
  animation: bp-step 0.65s cubic-bezier(.2,.8,.2,1) forwards;
}

.bp-step-1 {
  animation-delay: 0.4s;
}

.bp-step-2 {
  animation-delay: 1.4s;
}

.bp-step-3 {
  animation-delay: 2.4s;
}

.bp-step-card {
  animation: bp-step-glow 3.5s ease-in-out 3.2s infinite;
}

@media (prefers-reduced-motion: reduce) {
  .bp-step {
    opacity: 1;
    animation: none;
  }

  .bp-step-card {
    animation: none;
  }
}
        @keyframes bp-pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(16,185,129,.45); } 50% { box-shadow: 0 0 0 8px rgba(16,185,129,0); } }
        .bp-up { animation: bp-up .6s cubic-bezier(.2,.8,.2,1) both; }
        .bp-float { animation: bp-float 6s ease-in-out infinite; }
        .bp-drift { animation: bp-drift 10s ease-in-out infinite; }
        .bp-spin { animation: bp-spin .8s linear infinite; }
        .bp-line { transform-origin: top; animation: bp-line 1s ease-out .6s both; }
        .bp-pulse { animation: bp-pulse 2.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .bp-up,.bp-float,.bp-drift,.bp-line,.bp-pulse { animation: none; } }
      `}</style>

      {/* ---------- Left: product story ---------- */}
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="bp-drift absolute -left-24 -top-24 h-96 w-96 rounded-full bg-emerald-200/50 blur-3xl" />
        <div
          className="bp-drift absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-amber-200/50 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(5,150,105,.18) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="bp-up relative flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Amber Group"
            width={44}
            height={44}
            priority
            className="h-11 w-11 object-contain"
          />
          <div className="leading-tight">
            <p className="font-bold text-slate-900">Amber Group India</p>
            <p className="text-xs font-medium uppercase tracking-widest text-emerald-700">
              Best Practice Portal
            </p>
          </div>
        </div>

        <div className="relative">
          <h2
            className="bp-up max-w-xl text-4xl font-extrabold leading-tight text-slate-900 xl:text-5xl"
            style={{ animationDelay: ".1s" }}
          >
            Turn proven ideas into{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              standard practice.
            </span>
          </h2>
          <p
            className="bp-up mt-4 max-w-lg text-base text-slate-600"
            style={{ animationDelay: ".2s" }}
          >
            A single platform to capture, approve and replicate operational
            improvements across every plant.
          </p>

          <div
            className="mt-8 flex flex-wrap gap-2 bp-up"
            style={{ animationDelay: ".3s" }}
          >
            {CATEGORIES.map((c) => (
              <span
                key={c}
                className="rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-xs font-medium text-emerald-800 shadow-sm"
              >
                {c}
              </span>
            ))}
          </div>

          <div className="relative mt-10 grid max-w-xl gap-5">
            {/* Animated connecting line */}
            <div
              className="bp-line absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-emerald-400 via-emerald-500 to-amber-300"
              style={{
                transformOrigin: "top",
                animationDelay: "0.8s",
              }}
            />

            {STEPS.map((s, i) => (
              <div
                key={s.no}
                className={`bp-step bp-step-${i + 1} relative flex gap-4`}
              >
                {/* Step number */}
                <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-emerald-500 bg-emerald-600 text-sm font-bold text-white shadow-md shadow-emerald-500/20">
                  {s.no}
                </span>

                {/* Step content */}
                <div className="bp-step-card flex-1 rounded-2xl border border-slate-100 bg-white/95 px-4 py-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-slate-900">{s.title}</p>

                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                      Step {s.no}
                    </span>
                  </div>

                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {s.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
              Implemented across
            </span>
            {PLANTS.map((p, i) => (
              <span
                key={p}
                className="bp-float rounded-lg bg-slate-900/90 px-2.5 py-1 text-xs font-semibold text-white"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                {p}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Amber Group India
          </p>
        </div>
      </section>

      {/* ---------- Right: sign in ---------- */}
      <section className="relative flex items-center justify-center overflow-hidden bg-slate-50 p-6">
        <div className="bp-drift absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-200/50 blur-3xl lg:hidden" />
        <form
          onSubmit={handleSubmit}
          className="bp-up relative w-full max-w-md space-y-6 rounded-3xl border border-slate-100 bg-white p-8 shadow-2xl shadow-emerald-900/10 sm:p-10"
        >
          <div>
            <Image
              src="/logo.png"
              alt="Amber Group"
              width={48}
              height={48}
              priority
              className="mb-5 h-12 w-12 object-contain lg:hidden"
            />
            <h1 className="text-2xl font-bold text-slate-900">
              Sign in to your account
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Access the Best Practice Portal with your company credentials.
            </p>
          </div>

          <div className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Work email
              </span>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <Icon d={MAIL} />
                </span>
                <input
                  className={field}
                  type="email"
                  placeholder="name@ambergroupindia.com"
                  required
                  value={form.email}
                  onChange={set("email")}
                  autoComplete="username"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                Password
              </span>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <Icon d={LOCK} />
                </span>
                <input
                  className={`${field} pr-12`}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  required
                  value={form.password}
                  onChange={set("password")}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <Icon d={showPassword ? EYE_OFF : EYE} />
                </button>
              </div>
            </label>
          </div>

          <button
            disabled={isLoading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/40 active:translate-y-0 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isLoading && (
              <span className="bp-spin h-4 w-4 rounded-full border-2 border-white/40 border-t-white" />
            )}
            {isLoading ? "Signing in…" : "Sign in"}
          </button>

          <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
            <Icon
              d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z"
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            <p>
              Authorized Amber Group personnel only. Accounts are created by
              your administrator.
            </p>
          </div>
        </form>
      </section>
    </main>
  );
}
