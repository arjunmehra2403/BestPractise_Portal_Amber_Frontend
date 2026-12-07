"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  Download,
  FileText,
  Layers3,
  ShieldCheck,
  Users,
  XCircle,
} from "lucide-react";

import Avatar from "@/components/common/Avatar";
import AdoptModal from "@/components/user/AdoptModal";
import { useGetPracticeByIdQuery } from "@/store/api/practiceApi";
import { API_URL, PLANTS } from "@/lib/constants";
import { formatDate, formatDateTime } from "@/lib/utils";

/* -------------------- Small Components -------------------- */

function StatusBadge({ status }) {
  const styles = {
    accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    rejected: "bg-red-50 text-red-700 border-red-200",
  };

  const value = status || "pending";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${
        styles[value] || "bg-slate-50 text-slate-600 border-slate-200"
      }`}
    >
      {value === "accepted" ? (
        <CheckCircle2 className="h-3.5 w-3.5" />
      ) : value === "rejected" ? (
        <XCircle className="h-3.5 w-3.5" />
      ) : (
        <Clock3 className="h-3.5 w-3.5" />
      )}
      {value}
    </span>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex min-w-0 items-start gap-2.5">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
        <Icon className="h-4 w-4" />
      </div>

      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
          {label}
        </p>
        <p className="mt-0.5 break-words text-sm font-semibold text-slate-800">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );
}

function SectionHeading({ icon: Icon, title, subtitle, action }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <Icon className="h-4.5 w-4.5" />
        </div>

        <div className="min-w-0">
          <h2 className="text-base font-bold text-slate-900">{title}</h2>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
          )}
        </div>
      </div>

      {action}
    </div>
  );
}

function PlantTile({ plant, count, names }) {
  const done = count > 0;

  return (
    <div
      className={`relative flex min-w-0 items-center gap-3 rounded-xl border p-3 transition ${
        done
          ? "border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50"
          : "border-dashed border-slate-200 bg-slate-50/70"
      }`}
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
          done
            ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/25"
            : "bg-white text-slate-300 ring-1 ring-slate-200"
        }`}
      >
        {done ? (
          <CheckCircle2 className="h-5 w-5" />
        ) : (
          <Building2 className="h-5 w-5" />
        )}
      </div>

      <div className="min-w-0">
        <p className="text-sm font-bold text-slate-900">{plant}</p>
        <p
          className={`truncate text-[11px] ${
            done ? "font-medium text-emerald-700" : "text-slate-400"
          }`}
          title={done ? names.join(", ") : undefined}
        >
          {done ? names.join(", ") : "Not implemented yet"}
        </p>
      </div>

      {done && (
        <span className="ml-auto rounded-md bg-white px-1.5 py-0.5 text-[11px] font-bold text-emerald-700 shadow-sm">
          {count}
        </span>
      )}
    </div>
  );
}

/* -------------------- Main Component -------------------- */
// role = "user" | "admin"

export default function PracticeDetailView({ id, role = "user" }) {
  const isAdmin = role === "admin";
  const backHref = isAdmin ? "/admin/practices" : "/user";
  const backLabel = isAdmin ? "Back to Review Practices" : "Back to Best Practices";

  const [openAdoptModal, setOpenAdoptModal] = useState(false);

  const {
    data: practice,
    isLoading,
    isError,
    refetch,
  } = useGetPracticeByIdQuery(id, {
    skip: !id,
  });

  /* Loading */
  if (isLoading) {
    return (
      <div className="grid min-h-[50vh] place-items-center">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-[3px] border-emerald-100 border-t-emerald-600" />
          <p className="mt-3 text-sm text-slate-500">
            Loading practice details...
          </p>
        </div>
      </div>
    );
  }

  /* Error */
  if (isError || !practice) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
          <FileText className="h-6 w-6" />
        </div>

        <h2 className="mt-4 text-lg font-bold text-slate-900">
          Practice not available
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          This practice may not exist or you may not have permission to view it.
        </p>

        <div className="mt-5 flex justify-center gap-2">
          <button
            type="button"
            onClick={refetch}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            Try again
          </button>

          <Link
            href={backHref}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            {isAdmin ? "Back to review" : "Back to feed"}
          </Link>
        </div>
      </div>
    );
  }

  const adoptions = practice.adoptions || [];

  const plantStats = PLANTS.map((plant) => {
    const list = adoptions.filter((a) => a.plant === plant);
    return {
      plant,
      count: list.length,
      names: list.map((a) => a.user?.name).filter(Boolean),
    };
  });
  const coveredPlants = plantStats.filter((p) => p.count > 0).length;

  return (
    <div className="w-full min-w-0 max-w-none space-y-4 pb-8">
      {/* Back navigation */}
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-emerald-700"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {backLabel}
      </Link>

      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 px-5 py-5 text-white shadow-sm sm:px-6">
        <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-white/[0.06]" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-teal-300/[0.07]" />

        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-semibold">
              BEST PRACTICE
            </span>

            <span className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[11px] font-medium capitalize">
              {practice.category}
            </span>

            <StatusBadge status={practice.status} />
          </div>

          <div className="mt-3 max-w-4xl">
            <h1 className="text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">
              {practice.bpName}
            </h1>

            <p className="mt-1.5 text-sm text-emerald-50">
              {practice.planName}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3">
            <div className="flex items-center gap-2.5">
              <Avatar name={practice.author?.name} />

              <div>
                <p className="text-xs font-semibold">
                  {practice.author?.name || "Unknown author"}
                </p>
                <p className="text-[11px] text-emerald-100">
                  Submitted {formatDateTime(practice.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-emerald-100">
              <Users className="h-4 w-4" />
              {adoptions.length}{" "}
              {adoptions.length === 1 ? "Implementation" : "Implementations"}
            </div>
          </div>
        </div>
      </section>

      {/* Rejected reason */}
      {practice.status === "rejected" && (
        <div className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3">
          <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-rose-800">
              This practice was rejected
            </p>
            <p className="mt-0.5 break-words text-sm text-rose-700">
              Reason: {practice.rejectReason || "No reason provided"}
            </p>
          </div>
        </div>
      )}

      {/* Practice Information strip */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <InfoItem
            icon={Layers3}
            label="Plan Name"
            value={practice.planName}
          />

          <InfoItem
            icon={CalendarDays}
            label="Submitted On"
            value={formatDateTime(practice.createdAt)}
          />

          <InfoItem
            icon={Clock3}
            label="Last Updated"
            value={formatDateTime(practice.updatedAt)}
          />

          <InfoItem
            icon={CheckCircle2}
            label="Reviewed On"
            value={
              practice.reviewedAt
                ? formatDateTime(practice.reviewedAt)
                : "Awaiting review"
            }
          />
        </div>
      </section>

      {/* Main Content */}
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
        {/* Left Content */}
        <div className="space-y-4 lg:col-span-2">
          {/* Description */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <SectionHeading
              icon={Layers3}
              title="Practice Overview"
              subtitle="Description and details of the improvement"
            />

            <div className="mt-4 border-t border-slate-100 pt-4">
              <p className="whitespace-pre-line text-sm leading-6 text-slate-600">
                {practice.description || "No description provided."}
              </p>
            </div>
          </section>

          {/* Implementation Details */}
          <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <SectionHeading
              icon={Users}
              title="Implementation Details"
              subtitle="Plants currently implementing this practice"
              action={
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600">
                    {coveredPlants}/{PLANTS.length} Plants
                  </span>
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                    {adoptions.length} Total
                  </span>
                </div>
              }
            />

            {/* Plant coverage */}
            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
              {plantStats.map((p) => (
                <PlantTile key={p.plant} {...p} />
              ))}
            </div>

            {adoptions.length > 0 ? (
              <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                <div className="hidden grid-cols-12 gap-3 bg-slate-50 px-3 py-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 sm:grid">
                  <div className="col-span-4">Employee</div>
                  <div className="col-span-3">Plant</div>
                  <div className="col-span-3">Responsibility</div>
                  <div className="col-span-2">Target Date</div>
                </div>

                <div className="divide-y divide-slate-100">
                  {adoptions.map((item, index) => (
                    <div
                      key={item._id || index}
                      className="grid grid-cols-1 gap-3 px-3 py-3 transition hover:bg-emerald-50/30 sm:grid-cols-12 sm:items-center sm:gap-3"
                    >
                      <div className="flex items-center gap-2.5 sm:col-span-4">
                        <Avatar
                          name={item.user?.name}
                          size="h-8 w-8 text-[11px]"
                        />

                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-slate-800">
                            {item.user?.name || "User"}
                          </p>
                          <p className="truncate text-[10px] text-slate-400">
                            {isAdmin && item.user?.email
                              ? item.user.email
                              : `Implementation ${index + 1}`}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-600 sm:col-span-3">
                        <Building2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 sm:hidden" />
                        <span className="font-medium">
                          {item.plant || "Not specified"}
                        </span>
                      </div>

                      <div className="flex items-start gap-2 text-xs text-slate-600 sm:col-span-3">
                        <ClipboardCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 sm:hidden" />
                        <span>{item.responsibility || "Not specified"}</span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-600 sm:col-span-2">
                        <CalendarDays className="h-3.5 w-3.5 shrink-0 text-slate-400 sm:hidden" />
                        <span>
                          {item.targetDate
                            ? formatDate(item.targetDate)
                            : "Not set"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-4 flex items-center gap-3 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-3.5">
                <Users className="h-6 w-6 shrink-0 text-slate-300" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-700">
                    No implementations yet
                  </p>
                  <p className="text-xs text-slate-500">
                    {isAdmin
                      ? "No user has implemented this practice yet."
                      : "Be the first to implement this practice."}
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-24">
          {/* Document */}
          {practice.file?.originalName && (
            <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
              <h2 className="text-sm font-bold text-slate-900">
                Supporting Document
              </h2>

              <div className="mt-3 flex min-w-0 items-center gap-3 rounded-lg border border-emerald-100 bg-emerald-50/60 p-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-700">
                  <FileText className="h-4 w-4" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-slate-800">
                    {practice.file.originalName}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-500">
                    Attached file
                  </p>
                </div>
              </div>

              <a
                href={`${API_URL}/practices/${practice._id}/file`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
              >
                <Download className="h-3.5 w-3.5" />
                Open Document
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </section>
          )}

          {/* Implement action (user) / Admin note (admin) */}
          {isAdmin ? (
            <section className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-4 shadow-sm sm:p-5">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-600 ring-1 ring-slate-200">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <h2 className="text-sm font-bold text-slate-900">Admin view</h2>
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-600">
                You are viewing this practice as an administrator. Accept or
                reject it from the Review Practices page.
              </p>
            </section>
          ) : (
            practice.status === "accepted" && (
              <section className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-4 shadow-sm sm:p-5">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>

                  <h2 className="text-sm font-bold text-slate-900">
                    Implement this Practice
                  </h2>
                </div>

                <p className="mt-2 text-xs leading-5 text-slate-600">
                  Adopt this best practice at your plant and contribute to
                  continuous improvement.
                </p>

                {practice.adopted ? (
                  <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-200 bg-white px-3 py-2.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    You are implementing this practice
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setOpenAdoptModal(true)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:from-emerald-700 hover:to-teal-700 active:scale-[0.98]"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Accept & Implement
                  </button>
                )}
              </section>
            )
          )}
        </aside>
      </div>

      {/* Adoption Modal (sirf user) */}
      {!isAdmin && openAdoptModal && (
        <AdoptModal
          practice={practice}
          onClose={() => setOpenAdoptModal(false)}
        />
      )}
    </div>
  );
}