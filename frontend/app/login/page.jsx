"use client";
import { useState } from "react";
import Image from "next/image";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useLoginMutation } from "@/store/api/authApi";
import { homeFor } from "@/hooks/useAuthGuard";
import { run } from "@/lib/notify";

// Body & UI font: clean executive geometric sans
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Heading font: normal (first line) + italic (highlighted phrase) dono styles load honge
const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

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

/* ---------- Steps timing (seconds) ----------
   STEP_START : pehla step kab aayega
   STEP_GAP   : do steps ke beech ka gap
   Loop (droplet/glow) tab shuru hota hai jab teeno steps aa chuke hon.
*/
const STEP_START = 0.7;
const STEP_GAP = 1.2;
const STEP_ENTER = 0.9; // ek step ki entrance animation ki duration
const LINE_DURATION = STEP_GAP * (STEPS.length - 1) + 0.6;
const LOOP_START = +(
  STEP_START +
  STEP_GAP * (STEPS.length - 1) +
  STEP_ENTER +
  0.2
).toFixed(2);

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

  // Input padding screen ki height ke hisaab se adjust hota hai
  const field =
    "w-full rounded-xl border border-slate-200/90 bg-[#F7F9FC] py-[clamp(0.65rem,1.7vh,0.95rem)] pl-11 pr-4 text-[15px] font-medium text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-[#445fa0]/45 focus:border-[#445fa0] focus:bg-white focus:ring-4 focus:ring-[#445fa0]/15";

  return (
    <main
      className={`${sans.className} grid min-h-dvh bg-white text-slate-800 lg:h-dvh lg:grid-cols-2 lg:overflow-hidden`}
    >
      <style>{`
        @keyframes bp-up {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes bp-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes bp-drift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(22px, -18px) scale(1.08); }
        }
        @keyframes bp-spin {
          to { transform: rotate(360deg); }
        }

        @keyframes bp-line {
          from { transform: scaleY(0); opacity: 0; }
          12% { opacity: 1; }
          to { transform: scaleY(1); opacity: 1; }
        }

        @keyframes bp-step-drop {
          0% {
            opacity: 0;
            transform: translateY(-22px) scale(0.96);
            filter: blur(6px);
          }
          60% {
            opacity: 1;
            transform: translateY(3px) scale(1.005);
            filter: blur(0);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
            filter: blur(0);
          }
        }

        /* Number badge: spring jaisa pop */
        @keyframes bp-node-pop {
          0% { opacity: 0; transform: scale(0.3); }
          55% { opacity: 1; transform: scale(1.14); }
          78% { transform: scale(0.96); }
          100% { opacity: 1; transform: scale(1); }
        }

        /* Continuous liquid droplet falling down the timeline track */
        @keyframes bp-droplet-fall {
          0% {
            top: 0%;
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
          }
          5% {
            top: 0%;
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
          15% {
            top: 0%;
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.88);
          }
          24% {
            opacity: 1;
            transform: translate(-50%, -50%) scaleX(0.78) scaleY(1.38);
          }
          33% {
            top: 50%;
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.05);
          }
          48% {
            top: 50%;
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.88);
          }
          57% {
            opacity: 1;
            transform: translate(-50%, -50%) scaleX(0.78) scaleY(1.38);
          }
          66% {
            top: 100%;
            opacity: 1;
            transform: translate(-50%, -50%) scale(1.05);
          }
          84% {
            top: 100%;
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.88);
          }
          94%, 100% {
            top: 100%;
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.45);
          }
        }

        /* Droplet impact ripple ring on each step badge */
        @keyframes bp-droplet-ripple {
          0% {
            transform: scale(0.95);
            opacity: 0;
          }
          6% {
            transform: scale(1);
            opacity: 0.75;
          }
          26% {
            transform: scale(1.75);
            opacity: 0;
          }
          100% {
            transform: scale(1.75);
            opacity: 0;
          }
        }

        /* Synchronized blinking droplet indicator inside each step */
        @keyframes bp-droplet-blink {
          0%, 30%, 100% {
            opacity: 0.3;
            transform: scale(0.85);
            box-shadow: 0 0 0 0 rgba(255, 0, 7, 0);
          }
          7%, 18% {
            opacity: 1;
            transform: scale(1.2);
            box-shadow: 0 0 10px 2px rgba(255, 0, 7, 0.55);
          }
          12% {
            opacity: 0.55;
            transform: scale(0.95);
          }
        }

        /* Synchronized card highlight as the droplet lands */
        @keyframes bp-step-highlight {
          0%, 32%, 100% {
            border-color: rgba(68, 95, 160, 0.14);
            box-shadow: 0 2px 12px rgba(68, 95, 160, 0.05);
            transform: translateX(0);
          }
          8%, 22% {
            border-color: rgba(255, 0, 7, 0.38);
            box-shadow: 0 14px 30px -10px rgba(68, 95, 160, 0.22);
            transform: translateX(4px);
          }
        }

        /* Synchronized badge glow */
        @keyframes bp-badge-glow {
          0%, 32%, 100% {
            box-shadow: 0 4px 12px rgba(68, 95, 160, 0.28);
            transform: scale(1);
          }
          8%, 22% {
            box-shadow: 0 0 0 4px rgba(255, 0, 7, 0.2), 0 8px 20px rgba(68, 95, 160, 0.45);
            transform: scale(1.06);
          }
        }

        /* Heading underline: haath se khinchi hui line jaisa draw hota hai */
        @keyframes bp-draw {
          from { stroke-dashoffset: 320; }
          to { stroke-dashoffset: 0; }
        }

        /* Premium heading: gradient ke upar halki si chamak (shimmer) */
        @keyframes bp-shimmer {
          from { background-position: 0% 50%; }
          to { background-position: 100% 50%; }
        }

        /* Heading ke paas chhota sparkle twinkle */
        @keyframes bp-twinkle {
          0%, 100% { opacity: 0.35; transform: scale(0.8) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.15) rotate(18deg); }
        }

        .bp-up {
          animation: bp-up 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        .bp-float {
          animation: bp-float 6s ease-in-out infinite;
        }
        .bp-drift {
          animation: bp-drift 10s ease-in-out infinite;
        }
        .bp-spin {
          animation: bp-spin 0.8s linear infinite;
        }

        /* Track: pehle step ke saath shuru, aakhri step tak grow */
        .bp-line {
          transform-origin: top;
          opacity: 0;
          animation: bp-line ${LINE_DURATION}s cubic-bezier(0.45, 0, 0.25, 1) ${STEP_START + 0.15}s both;
        }

        .bp-underline {
          stroke-dasharray: 320;
          stroke-dashoffset: 320;
          animation: bp-draw 1s cubic-bezier(0.22, 1, 0.36, 1) 0.9s forwards;
        }
        .bp-underline-2 {
          stroke-dasharray: 320;
          stroke-dashoffset: 320;
          animation: bp-draw 1s cubic-bezier(0.22, 1, 0.36, 1) 1.25s forwards;
        }

        /* Italic highlight phrase: Amber Group #445fa0 → #ff0007 gradient with slow shimmer */
        .bp-gradient-text {
          background-image: linear-gradient(
            100deg,
            #2c3f6f 0%,
            #445fa0 28%,
            #ff0007 52%,
            #445fa0 78%,
            #2c3f6f 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          color: transparent;
          animation: bp-shimmer 6s ease-in-out 1.4s infinite alternate;
        }

        .bp-twinkle {
          animation: bp-twinkle 3.2s ease-in-out infinite;
        }

        /* Har step ka apna delay --d variable se aata hai (ek-ek karke) */
        .bp-step {
          opacity: 0;
          will-change: transform, opacity, filter;
          animation: bp-step-drop ${STEP_ENTER}s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0s) forwards;
        }
        .bp-node {
          opacity: 0;
          animation: bp-node-pop 0.65s cubic-bezier(0.34, 1.4, 0.64, 1) calc(var(--d, 0s) + 0.25s) forwards;
        }

        /* Loop animations: sab steps aane ke baad shuru */
        .bp-droplet {
          animation: bp-droplet-fall 4.8s cubic-bezier(0.45, 0.05, 0.55, 0.95) ${LOOP_START}s infinite;
          opacity: 0;
        }

        .bp-ripple {
          animation: bp-droplet-ripple 4.8s ease-out infinite;
          opacity: 0;
        }
        .bp-blink {
          animation: bp-droplet-blink 4.8s ease-in-out infinite;
        }
        .bp-step-card {
          animation: bp-step-highlight 4.8s ease-in-out infinite;
        }
        .bp-badge-pulse {
          animation: bp-badge-glow 4.8s ease-in-out infinite;
        }

        .bp-sync-1 { animation-delay: ${LOOP_START}s; }
        .bp-sync-2 { animation-delay: ${(LOOP_START + 1.6).toFixed(2)}s; }
        .bp-sync-3 { animation-delay: ${(LOOP_START + 3.2).toFixed(2)}s; }

        @media (prefers-reduced-motion: reduce) {
          .bp-up,
          .bp-float,
          .bp-drift,
          .bp-line,
          .bp-step,
          .bp-node,
          .bp-droplet,
          .bp-ripple,
          .bp-blink,
          .bp-step-card,
          .bp-badge-pulse,
          .bp-gradient-text,
          .bp-twinkle {
            animation: none;
            opacity: 1;
            transform: none;
            filter: none;
          }
          .bp-droplet,
          .bp-ripple {
            display: none;
          }
          .bp-underline,
          .bp-underline-2 {
            animation: none;
            stroke-dashoffset: 0;
          }
        }
      `}</style>

      {/* ---------- Left: product story ---------- */}
      <section className="relative hidden min-h-0 overflow-hidden bg-gradient-to-br from-[#EEF2FA] via-[#F9FAFD] to-[#FFF1F2]/75 px-10 py-[clamp(1rem,3.2vh,2.25rem)] lg:flex lg:h-dvh lg:flex-col lg:justify-between xl:px-16">
        {/* Soft ambient brand orbs */}
        <div className="bp-drift absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#445fa0]/18 blur-3xl" />
        <div
          className="bp-drift absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#ff0007]/12 blur-3xl"
          style={{ animationDelay: "-5s" }}
        />

        {/* Subtle architectural blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(68,95,160,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(68,95,160,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "linear-gradient(135deg, black 0%, rgba(0,0,0,0.55) 55%, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(135deg, black 0%, rgba(0,0,0,0.55) 55%, transparent 95%)",
          }}
        />

        {/* Precision dot matrix overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              "radial-gradient(rgba(68, 95, 160, 0.16) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Geometric logo-inspired triangle & diagonal swoosh backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 800"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="bp-bg-blue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#445fa0" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#445fa0" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="bp-bg-red" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff0007" stopOpacity="0.11" />
              <stop offset="60%" stopColor="#ff0007" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#ff0007" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M480 760 L670 300 L860 760 Z"
            stroke="#445fa0"
            strokeOpacity="0.12"
            strokeWidth="1.5"
            fill="url(#bp-bg-blue)"
          />
          <path
            d="M545 730 L670 420 L795 730 Z"
            stroke="#445fa0"
            strokeOpacity="0.1"
            strokeWidth="1"
            strokeDasharray="6 6"
          />

          <path
            d="M280 820 L830 160 L860 220 L380 820 Z"
            fill="url(#bp-bg-red)"
          />
          <path
            d="M420 0 L800 320"
            stroke="#445fa0"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
          <path
            d="M0 640 L480 120"
            stroke="#ff0007"
            strokeOpacity="0.09"
            strokeWidth="1.2"
          />

          <circle
            cx="720"
            cy="120"
            r="170"
            stroke="#445fa0"
            strokeOpacity="0.09"
            strokeWidth="1"
          />
          <circle
            cx="720"
            cy="120"
            r="240"
            stroke="#445fa0"
            strokeOpacity="0.06"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
        </svg>

        {/* Brand header */}
        <div className="bp-up relative flex shrink-0 items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#445fa0]/18 bg-white/95 p-1.5 shadow-[0_8px_24px_-8px_rgba(68,95,160,0.22)] backdrop-blur">
            <Image
              src="/logo.png"
              alt="Amber Group"
              width={44}
              height={44}
              priority
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <p className="text-[16px] font-bold tracking-tight text-[#25365e]">
              Amber Group India
            </p>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#ff0007]">
              Best Practice Portal
            </p>
          </div>
        </div>

        {/* Hero & Droplet Steps */}
        <div className="relative my-auto min-h-0 py-2">
          <h2
            className={`bp-up ${serif.className} max-w-2xl text-[clamp(2rem,6.2vh,3.55rem)] leading-[1.08] tracking-tight`}
            style={{ animationDelay: ".1s" }}
          >
            {/* Line 1: normal (upright), refined weight */}
            <span className="block font-semibold not-italic text-[#25365e]">
              Turn proven ideas into
            </span>

            {/* Line 2: only this phrase is italic */}
            <span className="relative mt-1.5 inline-block pb-4 pr-4">
              <span className="bp-gradient-text font-extrabold italic">
                standard practice.
              </span>

              {/* Twinkling sparkle accent */}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="bp-twinkle absolute -right-1 -top-1 h-5 w-5 text-[#ff0007] xl:-top-2 xl:h-6 xl:w-6"
                fill="currentColor"
              >
                <path d="M12 0c.7 6.2 5.8 11.3 12 12-6.2.7-11.3 5.8-12 12-.7-6.2-5.8-11.3-12-12C6.2 11.3 11.3 6.2 12 0z" />
              </svg>

              {/* Animated hand-drawn double underline */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute -bottom-0.5 left-0 h-4 w-full"
              >
                <defs>
                  <linearGradient id="bp-ul" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#445fa0" />
                    <stop offset="0.62" stopColor="#445fa0" />
                    <stop offset="1" stopColor="#ff0007" />
                  </linearGradient>
                </defs>
                <path
                  className="bp-underline"
                  d="M2 7 C 60 2, 120 10, 180 5 S 270 3, 298 6"
                  fill="none"
                  stroke="url(#bp-ul)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <path
                  className="bp-underline-2"
                  d="M40 13 C 100 9, 170 14, 250 10"
                  fill="none"
                  stroke="url(#bp-ul)"
                  strokeOpacity="0.55"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p
            className="bp-up mt-[clamp(0.5rem,1.8vh,1rem)] max-w-xl text-[clamp(0.875rem,2vh,1rem)] leading-relaxed text-slate-600"
            style={{ animationDelay: ".2s" }}
          >
            A single platform to capture, approve and replicate operational
            improvements across every plant.
          </p>

          {/* Chips: bahut chhoti screen height par hide ho jate hain */}
          <div
            className="bp-up mt-[clamp(0.6rem,2vh,1.25rem)] flex flex-wrap gap-2 [@media(max-height:680px)]:hidden"
            style={{ animationDelay: ".3s" }}
          >
            {CATEGORIES.map((c) => (
              <span
                key={c}
                className="rounded-full border border-[#445fa0]/18 bg-white/90 px-3.5 py-1.5 text-xs font-semibold tracking-tight text-[#445fa0] shadow-sm backdrop-blur-sm transition hover:border-[#ff0007]/40 hover:text-[#ff0007]"
              >
                {c}
              </span>
            ))}
          </div>

          {/* Droplet Timeline */}
          <div className="relative mt-[clamp(0.75rem,3vh,2rem)] grid max-w-2xl gap-[clamp(0.5rem,1.6vh,0.875rem)]">
            {/* Track + Falling Liquid Droplet */}
            <div className="pointer-events-none absolute inset-y-10 left-[21px] w-px">
              <div className="bp-line h-full w-full bg-gradient-to-b from-[#445fa0] via-[#445fa0]/75 to-[#ff0007]" />

              {/* Animated Droplet Bead */}
              <div className="bp-droplet absolute left-1/2">
                <div className="relative flex items-center justify-center">
                  <span className="absolute h-5 w-5 rounded-full bg-[#ff0007]/35 blur-[3px]" />
                  <span className="relative block h-3.5 w-2.5 rotate-45 rounded-b-full rounded-tl-full rounded-tr-full bg-gradient-to-br from-[#ff4d52] via-[#ff0007] to-[#b80005] shadow-[0_0_12px_rgba(255,0,7,0.75)] ring-2 ring-white/90" />
                </div>
              </div>
            </div>

            {STEPS.map((s, i) => {
              const syncClass = `bp-sync-${i + 1}`;
              const delay = `${(STEP_START + i * STEP_GAP).toFixed(2)}s`;
              return (
                <div
                  key={s.no}
                  className="bp-step relative flex items-center gap-4"
                  style={{ "--d": delay }}
                >
                  {/* Step Node with Droplet Ripple */}
                  <div className="bp-node relative z-10 flex h-11 w-11 shrink-0 items-center justify-center">
                    <span
                      className={`bp-ripple ${syncClass} absolute inset-0 rounded-full border-2 border-[#ff0007]/80 bg-[#ff0007]/15`}
                    />
                    <span
                      className={`bp-badge-pulse ${syncClass} relative grid h-11 w-11 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-[#2c3f6f] to-[#445fa0] text-sm font-bold tabular-nums text-white shadow-md shadow-[#445fa0]/30`}
                    >
                      {s.no}
                    </span>
                  </div>

                  {/* Step Content Card */}
                  <div
                    className={`bp-step-card ${syncClass} flex-1 rounded-2xl border border-[#445fa0]/15 bg-white/92 px-5 py-[clamp(0.4rem,1.3vh,0.75rem)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#445fa0]/40 hover:bg-white hover:shadow-lg hover:shadow-[#445fa0]/12`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[15px] font-bold tracking-tight text-[#25365e]">
                        {s.title}
                      </p>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ff0007]/20 bg-[#fff1f2] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#d40006]">
                        <span
                          className={`bp-blink ${syncClass} h-1.5 w-1.5 rounded-full bg-[#ff0007]`}
                        />
                        Step {s.no}
                      </span>
                    </div>

                    <p className="mt-1 text-[clamp(0.75rem,1.7vh,0.875rem)] leading-relaxed text-slate-600 [@media(max-height:600px)]:hidden">
                      {s.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="relative flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#445fa0]/15 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Implemented across
            </span>
            {PLANTS.map((p, i) => (
              <span
                key={p}
                className="bp-float inline-flex items-center gap-1.5 rounded-lg bg-[#445fa0] px-2.5 py-1 text-xs font-bold tracking-wide text-white shadow-sm shadow-[#445fa0]/25"
                style={{ animationDelay: `${i * 0.5}s` }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff0007]" />
                {p}
              </span>
            ))}
          </div>
          <p className="text-xs font-medium text-slate-500">
            © {new Date().getFullYear()} Amber Group India
          </p>
        </div>
      </section>

      {/* ---------- Right: sign in ---------- */}
      <section className="relative flex min-h-dvh overflow-x-hidden overflow-y-auto bg-[#F1F4FA] p-4 sm:p-8 lg:h-dvh lg:min-h-0 lg:p-[clamp(1rem,3vh,2.5rem)]">
        {/* Soft corner brand aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 88% 12%, rgba(68,95,160,0.14), transparent 42%), radial-gradient(circle at 12% 90%, rgba(255,0,7,0.09), transparent 40%)",
          }}
        />

        {/* Subtle geometric dot matrix (centre mein saaf, kinaron par fade) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(68, 95, 160, 0.22) 1.25px, transparent 1.25px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse 78% 74% at 50% 50%, black 28%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 78% 74% at 50% 50%, black 28%, transparent 100%)",
          }}
        />

        {/* Faint diagonal architectural lines matching Amber Group motif */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path
            d="M-80 920 L560 -40"
            stroke="#445fa0"
            strokeOpacity="0.06"
            strokeWidth="1.5"
          />
          <path
            d="M40 940 L680 -20"
            stroke="#ff0007"
            strokeOpacity="0.06"
            strokeWidth="1.2"
          />
          <path
            d="M520 920 L860 520"
            stroke="#445fa0"
            strokeOpacity="0.07"
            strokeWidth="1.2"
            strokeDasharray="6 6"
          />
        </svg>

        <div className="bp-drift pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#445fa0]/20 blur-3xl lg:hidden" />
        <div className="bp-drift pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#ff0007]/14 blur-3xl lg:hidden" />

        {/* m-auto: form hamesha center me, chhoti screen par andar scroll */}
        <form
          onSubmit={handleSubmit}
          className="bp-up relative z-10 m-auto w-full max-w-lg overflow-hidden rounded-3xl border border-[#445fa0]/15 bg-white/95 p-6 shadow-[0_26px_64px_-20px_rgba(68,95,160,0.25)] ring-1 ring-[#445fa0]/8 backdrop-blur-sm sm:p-10 lg:p-[clamp(1.5rem,4.5vh,3rem)]"
        >
          {/* Thin top brand accent bar (#445fa0 → #ff0007) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#445fa0] via-[#445fa0] to-[#ff0007]"
          />

          <div className="space-y-[clamp(1rem,2.8vh,1.75rem)]">
            <div>
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#445fa0]/18 bg-white p-1.5 shadow-sm lg:hidden">
                <Image
                  src="/logo.png"
                  alt="Amber Group"
                  width={44}
                  height={44}
                  priority
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff0007]">
                Portal Access
              </p>
              <h1 className="mt-1.5 text-[clamp(1.5rem,3.8vh,1.9rem)] font-extrabold tracking-tight text-[#25365e] max-lg:text-3xl">
                Sign in to your account
              </h1>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-500">
                Access the Best Practice Portal with your company credentials.
              </p>
            </div>

            <div className="space-y-[clamp(0.75rem,2vh,1rem)]">
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#2c3f6f]">
                  Work email
                </span>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#445fa0]/65">
                    <Mail className="h-5 w-5" strokeWidth={1.8} />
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
                <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#2c3f6f]">
                  Password
                </span>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#445fa0]/65">
                    <Lock className="h-5 w-5" strokeWidth={1.8} />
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
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition hover:bg-[#EEF2FA] hover:text-[#445fa0]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" strokeWidth={1.8} />
                    ) : (
                      <Eye className="h-5 w-5" strokeWidth={1.8} />
                    )}
                  </button>
                </div>
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2c3f6f] via-[#445fa0] to-[#526fb6] py-[clamp(0.75rem,2vh,1rem)] text-[15px] font-bold tracking-wide text-white shadow-lg shadow-[#445fa0]/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#445fa0]/40 active:translate-y-0 active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {isLoading && (
                <span className="bp-spin h-4 w-4 rounded-full border-2 border-white/40 border-t-white" />
              )}
              {isLoading ? "Signing in…" : "Sign in"}
            </button>

            <div className="flex items-start gap-2.5 rounded-xl border border-[#445fa0]/15 bg-[#F2F5FC] p-3.5 text-xs font-medium leading-relaxed text-[#2c3f6f]">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-[#ff0007]"
                strokeWidth={2}
              />
              <p>
                Authorized Amber Group personnel only. Accounts are created by
                your administrator.
              </p>
            </div>

            {/* Developer Credit */}
            <p className="text-center text-[10px] font-medium tracking-wide text-slate-400">
              Designed &amp; Developed by{" "}
              <span className="font-bold text-[#445fa0]">
                Arjun Singh Mehra
              </span>
              <span className="mx-1">·</span>
              For Amber Group India
            </p>
          </div>
        </form>
      </section>
    </main>
  );
}
