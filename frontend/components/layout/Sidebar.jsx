"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Amber Group brand icons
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
    <rect x="3" y="4" width="18" height="16" rx="3.5" />
    <rect
      x="5.6"
      y="6.6"
      width="5.2"
      height="10.8"
      rx="1.6"
      fill="currentColor"
      stroke="none"
      className="transition-transform duration-500"
      style={{
        transformBox: "fill-box",
        transformOrigin: "left center",
        transform: collapsed ? "scaleX(0.45)" : "scaleX(1)",
        opacity: 0.9,
      }}
    />
    <path
      d="M16.2 9.4L13.6 12l2.6 2.6"
      className="transition-transform duration-500"
      style={{
        transformBox: "fill-box",
        transformOrigin: "center",
        transform: collapsed ? "rotate(180deg)" : "rotate(0deg)",
      }}
    />
  </svg>
);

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

  // Mobile drawer: Escape + scroll lock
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

  const hideWhenMini = collapsed ? "lg:hidden" : "";
  const showWhenMini = collapsed ? "hidden lg:flex" : "hidden";

  return (
    <>
      <style>{`
        @keyframes sb-in {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes sb-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes sb-shine {
          0%, 55% { transform: translateX(-140%) skewX(-20deg); }
          100% { transform: translateX(240%) skewX(-20deg); }
        }

        @keyframes sb-pop {
          0% { opacity: 0; transform: scale(.6); }
          60% { opacity: 1; transform: scale(1.12); }
          100% { transform: scale(1); }
        }

        .sb-in {
          animation: sb-in .4s cubic-bezier(.2,.8,.2,1) both;
        }

        .sb-fade {
          animation: sb-fade .25s ease both;
        }

        .sb-label {
          animation: sb-in .35s ease both;
        }

        .sb-pop {
          animation: sb-pop .4s cubic-bezier(.34,1.4,.64,1) both;
        }

        .sb-shine {
          animation: sb-shine 3.8s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .sb-in, .sb-fade, .sb-label, .sb-pop, .sb-shine {
            animation: none !important;
          }
        }
      `}</style>

      {/* Mobile overlay */}
      {open && (
        <div
          className="sb-fade fixed inset-0 z-30 bg-[#172443]/45 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        aria-label="Sidebar"
        className={`
          fixed inset-y-0 left-0 z-40 flex flex-col
          border-r border-[#445fa0]/15
          bg-white
          shadow-[12px_0_40px_-22px_rgba(37,54,94,0.25)]
          transition-[transform,width] duration-300
          ease-[cubic-bezier(.2,.8,.2,1)]
          lg:translate-x-0 lg:shadow-none
          ${collapsed ? "lg:w-20" : "lg:w-64"}
          ${open ? "translate-x-0" : "-translate-x-full"}
          w-72 max-w-[85vw]
        `}
      >
        {/* Brand accent */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#25365e] via-[#445fa0] to-[#ff0007]" />

        {/* Collapse button */}
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!collapsed}
            className="
              group/toggle absolute -right-[27px] top-[84px] z-50
              hidden h-14 w-[27px] items-center justify-center
              rounded-r-xl border border-l-0 border-[#445fa0]/20
              bg-white text-[#445fa0]
              shadow-[6px_0_15px_-5px_rgba(37,54,94,.2)]
              transition-all duration-300
              hover:bg-[#445fa0] hover:text-white
              hover:shadow-lg hover:shadow-[#445fa0]/25
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-[#445fa0] lg:flex
            "
          >
            <PanelIcon collapsed={collapsed} />

            <span
              className="
              pointer-events-none absolute left-full top-1/2 ml-3
              -translate-y-1/2 whitespace-nowrap rounded-lg
              bg-[#25365e] px-3 py-2 text-[11px] font-semibold
              text-white opacity-0 shadow-lg transition
              group-hover/toggle:opacity-100
            "
            >
              {collapsed ? "Expand sidebar" : "Collapse sidebar"}
            </span>
          </button>
        )}

        {/* Header */}
        <div
          className={`
            relative flex shrink-0 items-center gap-3
            border-b border-[#445fa0]/10 px-5 pb-5 pt-7
            ${collapsed ? "lg:justify-center lg:gap-0 lg:px-0" : ""}
          `}
        >
          <div
            className="
            flex h-11 w-11 shrink-0 items-center justify-center
            rounded-xl border border-[#445fa0]/15 bg-white p-1.5
            shadow-[0_5px_16px_-7px_rgba(68,95,160,.3)]
          "
          >
            <Image
              src="/logo.png"
              alt="Amber Group"
              width={40}
              height={40}
              priority
              className="h-full w-full object-contain"
            />
          </div>

          <div
            className={`sb-label min-w-0 flex-1 leading-tight ${hideWhenMini}`}
          >
            <p className="truncate text-[15px] font-extrabold tracking-tight text-[#25365e]">
              Amber Group India
            </p>
            <p className="mt-1 truncate text-[9px] font-extrabold uppercase tracking-[.19em] text-[#ff0007]">
              Best Practice Portal
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-[#EEF2FA] hover:text-[#25365e] lg:hidden"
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

        {/* Role */}
        <div
          className={`
            relative px-5 pb-4 pt-4
            ${collapsed ? "lg:flex lg:justify-center lg:px-0" : ""}
          `}
        >
          <div
            title={collapsed ? title : undefined}
            className={`
              inline-flex min-h-8 items-center gap-2 rounded-lg
              border border-[#445fa0]/15 bg-[#F1F4FA]
              px-3 py-1.5 text-xs font-bold text-[#2c3f6f]
              ${collapsed ? "lg:h-8 lg:w-8 lg:justify-center lg:gap-0 lg:px-0" : ""}
            `}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff0007] opacity-50" />
              <span className="relative h-2 w-2 rounded-full bg-[#ff0007]" />
            </span>

            <span className={hideWhenMini}>{title}</span>
          </div>
        </div>

        {/* Navigation */}
        <nav
          className={`
            relative flex-1 space-y-1 overflow-y-auto px-3 py-2
            ${collapsed ? "lg:overflow-visible" : ""}
          `}
        >
          <p
            className={`px-3 pb-2 text-[10px] font-extrabold uppercase tracking-[.2em] text-slate-400 ${hideWhenMini}`}
          >
            Workspace
          </p>

          {collapsed && (
            <div className="mx-3 mb-3 hidden h-px bg-[#445fa0]/15 lg:block" />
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
                title={collapsed ? item.label : undefined}
                style={{ animationDelay: `${0.05 + i * 0.05}s` }}
                className={`
                  sb-in group relative flex items-center gap-3
                  rounded-xl px-3 py-2.5 text-sm font-semibold
                  transition-all duration-200
                  ${collapsed ? "lg:justify-center lg:gap-0 lg:px-0" : ""}
                  ${
                    active
                      ? "bg-gradient-to-r from-[#EEF2FA] to-[#F8F9FD] text-[#25365e] shadow-sm ring-1 ring-[#445fa0]/20"
                      : "text-slate-600 hover:bg-[#F5F7FC] hover:text-[#25365e]"
                  }
                `}
              >
                {/* Active indicator */}
                {active && (
                  <span
                    className="
                    absolute -left-3 bottom-2 top-2 w-[3px]
                    rounded-r-full bg-gradient-to-b
                    from-[#445fa0] to-[#ff0007]
                  "
                  />
                )}

                {/* Icon */}
                <span
                  className={`
                    relative grid h-9 w-9 shrink-0 place-items-center
                    rounded-lg transition-all duration-200
                    ${collapsed ? "lg:group-hover:scale-110" : ""}
                    ${
                      active
                        ? "bg-gradient-to-br from-[#2c3f6f] to-[#445fa0] text-white shadow-md shadow-[#445fa0]/25"
                        : "bg-[#F1F4FA] text-[#64759e] group-hover:bg-[#E6EBF7] group-hover:text-[#445fa0]"
                    }
                  `}
                >
                  <Icon name={item.icon} />

                  {hasBadge && (
                    <span
                      className={`
                      ${showWhenMini}
                      absolute -right-1.5 -top-1.5 min-w-[18px]
                      items-center justify-center rounded-full
                      bg-[#ff0007] px-1 text-[10px] font-extrabold
                      leading-[18px] text-white shadow-sm ring-2 ring-white
                    `}
                    >
                      {badgeText}
                    </span>
                  )}
                </span>

                {/* Label */}
                <span
                  className={`sb-label min-w-0 flex-1 whitespace-normal break-words leading-tight ${hideWhenMini}`}
                >
                  {item.label}
                </span>

                {/* Collapsed tooltip */}
                {collapsed && (
                  <span
                    role="tooltip"
                    className="
                      pointer-events-none absolute left-full top-1/2 z-50
                      ml-4 hidden -translate-y-1/2 items-center gap-2
                      whitespace-nowrap rounded-lg bg-[#25365e]
                      px-3 py-2 text-xs font-semibold text-white
                      shadow-xl group-hover:lg:flex
                      group-focus-visible:lg:flex
                    "
                  >
                    <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-[#25365e]" />
                    {item.label}

                    {hasBadge && (
                      <span className="rounded-full bg-[#ff0007] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {badgeText}
                      </span>
                    )}
                  </span>
                )}

                {/* Pending count */}
                {hasBadge ? (
                  <span
                    title={`${item.badge} pending review`}
                    aria-label={`${item.badge} pending practices`}
                    className={`
                      sb-pop relative inline-flex shrink-0 items-center
                      gap-1.5 overflow-hidden rounded-full px-2.5 py-1
                      text-[11px] font-extrabold tabular-nums
                      ${hideWhenMini}
                      ${
                        active
                          ? "bg-[#445fa0] text-white shadow-sm shadow-[#445fa0]/25"
                          : "border border-[#ff0007]/15 bg-[#FFF1F2] text-[#d40006] group-hover:bg-[#FFE5E7]"
                      }
                    `}
                  >
                    <span className="sb-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-current" />
                    <span className="relative">{badgeText}</span>
                  </span>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    className={`
                      h-4 w-4 shrink-0 transition-all
                      ${hideWhenMini}
                      ${
                        active
                          ? "text-[#ff0007] opacity-100"
                          : "-translate-x-1 text-[#445fa0] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }
                    `}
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

        {/* Footer */}
        <div
          className={`relative border-t border-[#445fa0]/10 p-4 ${
            collapsed ? "lg:p-3" : ""
          }`}
        >
          <div
            className={`
              relative overflow-hidden rounded-2xl
              border border-[#445fa0]/15
              bg-gradient-to-br from-[#F1F4FA] via-white to-[#FFF1F2]
              p-4
              ${hideWhenMini}
            `}
          >
            <div className="absolute -right-5 -top-5 h-20 w-20 rounded-full bg-[#445fa0]/10 blur-2xl" />

            <p className="relative text-sm font-extrabold text-[#25365e]">
              Share. Learn. Replicate.
            </p>

            <p className="relative mt-1.5 text-xs leading-relaxed text-slate-500">
              Every improvement counts. Turn great ideas into standard
              practices.
            </p>

            <div className="relative mt-3 h-1 overflow-hidden rounded-full bg-[#445fa0]/10">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#445fa0] to-[#ff0007]" />
            </div>
          </div>

          {collapsed && (
            <div
              title="Share. Learn. Replicate."
              className="mx-auto hidden h-10 w-10 place-items-center rounded-xl border border-[#445fa0]/15 bg-[#F1F4FA] text-[#445fa0] lg:grid"
            >
              <Icon name="check-circle" className="h-5 w-5" />
            </div>
          )}

          <p className="mt-3 text-center text-[10px] font-medium text-slate-400">
            <span className={hideWhenMini}>
              © {new Date().getFullYear()} Amber Group India
            </span>

            {collapsed && (
              <span className="hidden lg:inline-block">
                © {String(new Date().getFullYear()).slice(2)}
              </span>
            )}
          </p>
        </div>
      </aside>
    </>
  );
}
