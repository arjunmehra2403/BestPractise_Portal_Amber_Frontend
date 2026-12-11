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
  allPractices: "M4 6h16M4 12h16M4 18h10",
  adoptions: "M16 11a4 4 0 10-8 0M4 20v-1a5 5 0 015-5h6a5 5 0 015 5v1",
  "check-circle": "M21 12a9 9 0 11-18 0 9 9 0 0118 0zM8.5 12.5l2.5 2.5 4.5-5",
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

// Toggle tab icon: mini "sidebar panel" jo collapse/expand ke saath animate hota hai
const PanelIcon = ({ collapsed }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-[18px] w-[18px]"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {/* outer frame */}
    <rect x="3" y="4" width="18" height="16" rx="3.5" />
    {/* inner side panel (shrinks / grows) */}
    <rect
      x="5.6"
      y="6.6"
      width="5.2"
      height="10.8"
      rx="1.6"
      fill="currentColor"
      stroke="none"
      className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
      style={{
        transformBox: "fill-box",
        transformOrigin: "left center",
        transform: collapsed ? "scaleX(0.45)" : "scaleX(1)",
        opacity: 0.9,
      }}
    />
    {/* direction chevron (rotates) */}
    <path
      d="M16.2 9.4L13.6 12l2.6 2.6"
      className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)]"
      style={{
        transformBox: "fill-box",
        transformOrigin: "center",
        transform: collapsed ? "rotate(180deg)" : "rotate(0deg)",
      }}
    />
  </svg>
);

// Generic sidebar: items = [{ href, label, icon, badge }]
// collapsed / onToggle: desktop (lg+) par sidebar ko chota-bada karne ke liye
export default function Sidebar({
  title,
  items,
  open,
  onClose,
  collapsed = false,
  onToggle,
}) {
  const path = usePathname();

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

  // collapsed sirf desktop (lg) par apply hota hai, mobile drawer hamesha full rehta hai
  const hideWhenMini = collapsed ? "lg:hidden" : "";
  const showWhenMini = collapsed ? "hidden lg:flex" : "hidden";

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
        @keyframes sb-tip {
          from { opacity: 0; transform: translate(-6px, -50%); }
          to { opacity: 1; transform: translate(0, -50%); }
        }
        @keyframes sb-label-in {
          from { opacity: 0; transform: translateX(-12px); filter: blur(2px); }
          to { opacity: 1; transform: none; filter: blur(0); }
        }
        @keyframes sb-pop {
          0% { opacity: 0; transform: scale(0.6); }
          60% { opacity: 1; transform: scale(1.12); }
          100% { transform: scale(1); }
        }
        @keyframes sb-tab-glow {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.35); }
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
        .sb-tip {
          animation: sb-tip 0.18s ease-out both;
        }
        .sb-label {
          animation: sb-label-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) 0.1s both;
        }
        .sb-pop {
          animation: sb-pop 0.45s cubic-bezier(0.34, 1.4, 0.64, 1) 0.12s both;
        }
        .sb-tab-glow {
          animation: sb-tab-glow 2.4s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .sb-in,
          .sb-fade,
          .sb-counter-shine,
          .sb-tip,
          .sb-label,
          .sb-pop,
          .sb-tab-glow {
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
        className={`fixed inset-y-0 left-0 z-40 flex w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-2xl shadow-slate-900/10 transition-[transform,width] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:translate-x-0 lg:shadow-none ${
          collapsed ? "lg:w-20" : "lg:w-64"
        } ${open ? "translate-x-0" : "-translate-x-full"}`}
        aria-label="Sidebar"
      >
        {/* Desktop collapse / expand: clip-style tab attached to the sidebar edge */}
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className="group/toggle absolute -right-[26px] top-[84px] z-50 hidden h-14 w-[26px] items-center justify-center rounded-r-2xl border border-l-0 border-slate-200 bg-white text-slate-500 shadow-[8px_0_18px_-8px_rgba(15,23,42,0.22)] transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:translate-x-1 hover:border-emerald-400 hover:text-white hover:shadow-[10px_0_22px_-8px_rgba(16,185,129,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 active:scale-95 lg:flex"
          >
            {/* gradient fill on hover */}
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-r-2xl bg-gradient-to-b from-emerald-500 via-emerald-500 to-teal-600 opacity-0 transition-opacity duration-300 group-hover/toggle:opacity-100"
            />
            {/* glossy top light */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1/2 rounded-tr-2xl bg-gradient-to-b from-white/30 to-transparent opacity-0 transition-opacity duration-300 group-hover/toggle:opacity-100"
            />
            {/* live indicator dot */}
            <span
              aria-hidden="true"
              className="sb-tab-glow absolute right-1.5 top-1.5 h-1 w-1 rounded-full bg-emerald-400 group-hover/toggle:bg-white"
            />
            {/* grip line */}
            <span
              aria-hidden="true"
              className="absolute bottom-1.5 left-1/2 h-[3px] w-3 -translate-x-1/2 rounded-full bg-slate-200 transition-colors duration-300 group-hover/toggle:bg-white/60"
            />

            <span className="relative -ml-0.5">
              <PanelIcon collapsed={collapsed} />
            </span>

            {/* Tooltip */}
            <span
              role="tooltip"
              className="pointer-events-none absolute left-full top-1/2 ml-3 flex -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-semibold text-white opacity-0 shadow-xl shadow-slate-900/20 transition-all duration-200 group-hover/toggle:translate-x-0 group-hover/toggle:opacity-100"
            >
              <span
                aria-hidden="true"
                className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-slate-900"
              />
              {collapsed ? "Expand" : "Collapse"}
              <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-sans text-[10px] font-bold tracking-wide text-slate-200">
                Ctrl B
              </kbd>
            </span>
          </button>
        )}

        {/* Soft brand glow */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-emerald-50 to-transparent" />

        {/* Header: logo + brand */}
        <div
          className={`relative flex items-center gap-3 px-5 pb-5 pt-6 ${
            collapsed ? "lg:justify-center lg:gap-0 lg:px-0" : ""
          }`}
        >
          <Image
            src="/logo.png"
            alt="Amber Group"
            width={40}
            height={40}
            priority
            className="h-10 w-10 shrink-0 object-contain"
          />
          <div
            className={`sb-label min-w-0 flex-1 leading-tight ${hideWhenMini}`}
          >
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
        <div
          className={`relative px-5 pb-3 ${
            collapsed ? "lg:flex lg:justify-center lg:px-0" : ""
          }`}
        >
          <span
            title={collapsed ? title : undefined}
            className={`inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 transition-all duration-300 ${
              collapsed ? "lg:h-7 lg:w-7 lg:justify-center lg:gap-0 lg:px-0" : ""
            }`}
          >
            <span className="relative flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className={`sb-label ${hideWhenMini}`}>{title}</span>
          </span>
        </div>

        {/* Navigation */}
        <nav
          className={`relative flex-1 space-y-1 overflow-y-auto px-3 py-2 ${
            collapsed ? "lg:overflow-visible" : ""
          }`}
        >
          <p
            className={`sb-label px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 ${hideWhenMini}`}
          >
            Menu
          </p>
          {collapsed && (
            <div
              aria-hidden="true"
              className="mx-3 mb-2 hidden h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent lg:block"
            />
          )}

          {items.map((item, i) => {
            const active = isActive(item.href);
            const hasBadge = Number(item.badge) > 0;
            const badgeText = item.badge > 99 ? "99+" : item.badge;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                aria-label={collapsed ? item.label : undefined}
                style={{ animationDelay: `${0.05 + i * 0.06}s` }}
                className={`sb-in group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  collapsed ? "lg:justify-center lg:gap-0 lg:px-0" : ""
                } ${
                  active
                    ? "bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-800 shadow-sm ring-1 ring-emerald-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {active && (
                  <span className="absolute -left-3 bottom-2 top-2 w-1 rounded-r-full bg-gradient-to-b from-emerald-500 to-teal-400" />
                )}

                <span
                  className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-lg transition-all duration-300 ${
                    collapsed ? "lg:group-hover:scale-110" : ""
                  } ${
                    active
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/30"
                      : "bg-slate-100 text-slate-500 group-hover:bg-emerald-50 group-hover:text-emerald-600"
                  }`}
                >
                  <Icon name={item.icon} />

                  {/* Collapsed mode: compact badge on the icon */}
                  {hasBadge && (
                    <span
                      className={`${showWhenMini} sb-pop absolute -right-1.5 -top-1.5 min-w-[18px] items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 px-1 text-[10px] font-bold leading-[18px] tabular-nums text-white shadow-sm ring-2 ring-white`}
                    >
                      {badgeText}
                    </span>
                  )}
                </span>

                <span
                  className={`sb-label min-w-0 flex-1 whitespace-normal break-words leading-tight ${hideWhenMini}`}
                >
                  {item.label}
                </span>

                {/* Collapsed mode: hover tooltip */}
                {collapsed && (
                  <span
                    role="tooltip"
                    className="sb-tip pointer-events-none absolute left-full top-1/2 z-50 ml-4 hidden items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white shadow-xl shadow-slate-900/20 group-hover:lg:flex group-focus-visible:lg:flex"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-slate-900"
                    />
                    {item.label}
                    {hasBadge && (
                      <span className="rounded-full bg-amber-400 px-1.5 text-[10px] font-bold text-slate-900">
                        {badgeText}
                      </span>
                    )}
                  </span>
                )}

                {/* Upgraded Pending BP Counter (expanded mode) */}
                {hasBadge ? (
                  <span
                    title={`${item.badge} pending review`}
                    aria-label={`${item.badge} pending practices`}
                    className={`sb-pop relative inline-flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full px-2.5 py-1 text-[11px] font-bold tracking-tight tabular-nums transition-all duration-200 ${hideWhenMini} ${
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

                    <span className="relative leading-none">{badgeText}</span>
                  </span>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    className={`h-4 w-4 shrink-0 transition-all ${hideWhenMini} ${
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
        <div className={`relative p-4 ${collapsed ? "lg:p-3" : ""}`}>
          <div
            className={`sb-label rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-white p-4 ${hideWhenMini}`}
          >
            <p className="text-sm font-semibold text-slate-900">
              Share. Learn. Replicate.
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Every improvement counts — turn it into a standard practice.
            </p>
          </div>

          {/* Collapsed footer: compact brand mark */}
          {collapsed && (
            <div
              title="Share. Learn. Replicate."
              className="sb-pop mx-auto hidden h-11 w-11 place-items-center rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-white text-amber-600 lg:grid"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
              </svg>
            </div>
          )}

          <p
            className={`mt-3 text-center text-[11px] text-slate-400 ${
              collapsed ? "lg:text-[10px]" : ""
            }`}
          >
            <span className={`sb-label ${hideWhenMini}`}>
              © {new Date().getFullYear()} Amber Group India
            </span>
            {collapsed && (
              <span className="sb-pop hidden lg:inline-block">
                © {String(new Date().getFullYear()).slice(2)}
              </span>
            )}
          </p>
        </div>
      </aside>
    </>
  );
}