"use client";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Professional line icons (24x24). Items me `icon` ki jagah in keys me se koi ek do.
const ICONS = {
  overview: "M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z",
  review: "M9 4h6l1 2h3v14H5V6h3l1-2zM9 13l2 2 4-4",
  users:
    "M16 20v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 18.5V20M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM20 20v-1.5a3.5 3.5 0 00-2.5-3.3M15.5 4.2a3.5 3.5 0 010 6.6",
  history: "M12 7v5l3 2M21 12a9 9 0 11-3-6.7M21 4v4h-4",
  bpHistory:
    "M6 3h9l5 5v13H6a2 2 0 01-2-2V5a2 2 0 012-2z M14 3v6h6 M8 13h8 M8 17h8",
  feed: "M5 5h12a2 2 0 012 2v12H7a2 2 0 01-2-2V5zM19 9h2v8a2 2 0 01-2 2M8 9h8M8 13h8M8 16h5",
  submit: "M12 8v8M8 12h8M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  folder:
    "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z",
  folder:
    "M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z",
  allPractices: "M4 6h16M4 12h16M4 18h10",
  adoptions: "M16 11a4 4 0 10-8 0M4 20v-1a5 5 0 015-5h6a5 5 0 015 5v1",
};

const Icon = ({ name, className = "h-5 w-5" }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={ICONS[name] || ICONS.overview} />
  </svg>
);

// Generic sidebar: items = [{ href, label, icon, badge }]
export default function Sidebar({ title, items, open, onClose }) {
  const path = usePathname();
  // exact match for dashboard root, prefix match for the rest
  const isActive = (href) =>
    items[0]?.href === href ? path === href : path.startsWith(href);

  // Mobile drawer: Esc se band + background scroll lock
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <>
      <style>{`
        @keyframes sb-in {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes sb-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes sb-shine {
          0%, 55% { transform: translateX(-140%) skewX(-20deg); }
          100% { transform: translateX(240%) skewX(-20deg); }
        }
        .sb-in {
          animation: sb-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        .sb-fade {
          animation: sb-fade 0.25s ease both;
        }
        .sb-counter-shine {
          animation: sb-shine 3.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .sb-in,
          .sb-fade,
          .sb-counter-shine {
            animation: none !important;
          }
        }
      `}</style>

      {/* Mobile overlay */}
      {open && (
        <div
          className="sb-fade fixed inset-0 z-30 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-2xl shadow-slate-900/10 transition-transform duration-300 ease-out lg:w-64 lg:translate-x-0 lg:shadow-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Sidebar"
      >
        {/* Soft brand glow */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-emerald-50 to-transparent" />

        {/* Header: logo + brand */}
        <div className="relative flex items-center gap-3 px-5 pb-5 pt-6">
          <Image
            src="/logo.png"
            alt="Amber Group"
            width={40}
            height={40}
            priority
            className="h-10 w-10 shrink-0 object-contain"
          />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate font-bold text-slate-900">Amber Group</p>
            <p className="truncate text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
              Best Practice Portal
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 lg:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* Role badge */}
        <div className="relative px-5 pb-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {title}
          </span>
        </div>

        {/* Navigation */}
        <nav className="relative flex-1 space-y-1 overflow-y-auto px-3 py-2">
          <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Menu
          </p>

          {items.map((item, i) => {
            const active = isActive(item.href);
            const hasBadge = Number(item.badge) > 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                style={{ animationDelay: `${0.05 + i * 0.06}s` }}
                className={`sb-in group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-800 shadow-sm ring-1 ring-emerald-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {active && (
                  <span className="absolute -left-3 bottom-2 top-2 w-1 rounded-r-full bg-gradient-to-b from-emerald-500 to-teal-400" />
                )}

                <span
                  className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-all ${
                    active
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/30"
                      : "bg-slate-100 text-slate-500 group-hover:bg-emerald-50 group-hover:text-emerald-600"
                  }`}
                >
                  <Icon name={item.icon} />
                </span>

                <span className="min-w-0 flex-1 whitespace-normal break-words leading-tight">
                  {item.label}
                </span>

                {/* Upgraded Pending BP Counter */}
                {hasBadge ? (
                  <span
                    title={`${item.badge} pending review`}
                    aria-label={`${item.badge} pending practices`}
                    className={`relative inline-flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full px-2.5 py-1 text-[11px] font-bold tracking-tight tabular-nums transition-all duration-200 ${
                      active
                        ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-sm shadow-emerald-500/30 ring-1 ring-emerald-400/60"
                        : "bg-gradient-to-r from-amber-50 via-amber-50 to-orange-50 text-amber-800 shadow-2xs ring-1 ring-amber-300/80 group-hover:from-amber-100 group-hover:to-amber-50 group-hover:ring-amber-400/80"
                    }`}
                  >
                    {/* Subtle glossy sheen sweep */}
                    <span
                      aria-hidden="true"
                      className="sb-counter-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                    />

                    {/* Live pulse beacon dot */}
                    <span className="relative flex h-1.5 w-1.5 shrink-0">
                      <span
                        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                          active ? "bg-emerald-200" : "bg-amber-400"
                        }`}
                      />
                      <span
                        className={`relative inline-flex h-1.5 w-1.5 rounded-full ${
                          active ? "bg-white" : "bg-amber-500"
                        }`}
                      />
                    </span>

                    <span className="relative leading-none">
                      {item.badge > 99 ? "99+" : item.badge}
                    </span>
                  </span>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    className={`h-4 w-4 shrink-0 transition-all ${
                      active
                        ? "text-emerald-500 opacity-100"
                        : "-translate-x-1 text-slate-300 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer card */}
        <div className="relative p-4">
          <div className="rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-white p-4">
            <p className="text-sm font-semibold text-slate-900">
              Share. Learn. Replicate.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Every improvement counts — turn it into a standard practice.
            </p>
          </div>
          <p className="mt-3 text-center text-[11px] text-slate-400">
            © {new Date().getFullYear()} Amber Group India
          </p>
        </div>
      </aside>
    </>
  );
}
