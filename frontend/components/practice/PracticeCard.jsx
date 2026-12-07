"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Avatar from "@/components/common/Avatar";
import Badge from "@/components/common/Badge";
import { API_URL, CATEGORY_STYLE } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";

export default function PracticeCard({ practice: p, authorName, children }) {
  const pathname = usePathname();

  const detailsHref = `${
    pathname?.startsWith("/admin") ? "/admin/practices" : "/user/practices"
  }/${p._id}`;

  return (
    <article className="card relative animate-up overflow-hidden p-5 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-900/5">
      <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-300" />

      <header className="flex items-center gap-3 pt-1">
        <Avatar name={authorName || p.author?.name} />

        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-slate-900">
            {authorName || p.author?.name}
          </p>
          <p className="text-xs text-slate-500">
            {formatDateTime(p.createdAt)}
          </p>
        </div>

        <Badge className={CATEGORY_STYLE[p.category]}>{p.category}</Badge>
      </header>

      <div className="mt-4">
        <Link
          href={detailsHref}
          className="group inline-flex max-w-full items-center gap-2"
        >
          <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-emerald-700">
            {p.bpName}
          </h3>
        </Link>

        <span className="mt-1 inline-block rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
          Plan: {p.planName}
        </span>
      </div>

      {p.description && (
        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">
          {p.description}
        </p>
      )}

      {p.file?.originalName && (
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={`${API_URL}/practices/${p._id}/file`}
          className="mt-4 inline-flex max-w-full items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-800 transition hover:bg-emerald-100"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5zM14 3v5h5M9 13h6M9 17h4" />
          </svg>

          <span className="truncate">{p.file.originalName}</span>
        </a>
      )}

      <div className="mt-3">
        <Link
          href={detailsHref}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 transition hover:text-emerald-900"
        >
          View full details
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      {children}
    </article>
  );
}
