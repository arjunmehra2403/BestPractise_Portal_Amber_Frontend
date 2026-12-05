"use client";

import { useState } from "react";
import { useGetAdminHistoryQuery } from "@/store/api/practiceApi";

import {
  useGetUsersQuery,
  useGetAdminPracticesQuery,
} from "@/store/api/adminApi";

import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileText,
  Filter,
  History,
  Layers3,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  User,
  UserCheck,
  XCircle,
  X,
  Users,
} from "lucide-react";

// ---------------- CONFIG ----------------

const EVENT_OPTIONS = [
  { value: "", label: "All Activities" },
  { value: "BP_SUBMITTED", label: "BP Submitted" },
  { value: "BP_ACCEPTED", label: "BP Accepted" },
  { value: "BP_REJECTED", label: "BP Rejected" },
  { value: "BP_ADOPTED", label: "BP Adopted" },
  { value: "USER_DELETED", label: "User Deleted" },
];

const EVENT_CONFIG = {
  BP_SUBMITTED: {
    label: "BP Submitted",
    description: "A new best practice was submitted",
    icon: FileText,
    classes: "bg-blue-50 text-blue-700 ring-blue-100",
    dot: "bg-blue-500",
  },
  BP_ACCEPTED: {
    label: "BP Accepted",
    description: "Best practice approved by admin",
    icon: CheckCircle2,
    classes: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    dot: "bg-emerald-500",
  },
  BP_REJECTED: {
    label: "BP Rejected",
    description: "Best practice rejected by admin",
    icon: XCircle,
    classes: "bg-rose-50 text-rose-700 ring-rose-100",
    dot: "bg-rose-500",
  },
  BP_ADOPTED: {
    label: "BP Adopted",
    description: "A user adopted a best practice",
    icon: UserCheck,
    classes: "bg-violet-50 text-violet-700 ring-violet-100",
    dot: "bg-violet-500",
  },
  USER_DELETED: {
    label: "User Deleted",
    description: "User account deletion recorded",
    icon: Trash2,
    classes: "bg-amber-50 text-amber-800 ring-amber-100",
    dot: "bg-amber-500",
  },
};

// ---------------- DATA HELPERS ----------------

// Handles common API response formats:
// [], { users: [] }, { practices: [] }, { items: [] }, { data: [] }

const extractArray = (payload, keys = []) => {
  if (Array.isArray(payload)) return payload;

  if (!payload || typeof payload !== "object") return [];

  for (const key of keys) {
    if (Array.isArray(payload[key])) {
      return payload[key];
    }
  }

  if (payload.data) {
    return extractArray(payload.data, keys);
  }

  if (payload.result) {
    return extractArray(payload.result, keys);
  }

  return [];
};

const getRecordId = (record) => record?._id || record?.id || "";

const getUserName = (user) =>
  user?.name || user?.fullName || user?.username || "Unnamed User";

const getPracticeName = (practice) =>
  practice?.bpName ||
  practice?.planName ||
  practice?.title ||
  "Untitled Best Practice";

const getPracticeSubtitle = (practice) =>
  [practice?.planName, practice?.category, practice?.status]
    .filter(Boolean)
    .join(" • ");

const formatDate = (value) => {
  if (!value) return "Not available";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Not available";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};

const formatTime = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
};

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "U";

const getEventConfig = (eventType) =>
  EVENT_CONFIG[eventType] || {
    label: eventType || "Activity",
    description: "Recorded activity",
    icon: Activity,
    classes: "bg-slate-100 text-slate-700 ring-slate-200",
    dot: "bg-slate-400",
  };

const getActivityMessage = (item) => {
  const date = formatDate(item.eventAt);
  const time = formatTime(item.eventAt);
  const timestamp = time ? `${date} at ${time}` : date;

  switch (item.eventType) {
    case "BP_SUBMITTED":
      return `Submitted on ${timestamp}`;

    case "BP_ACCEPTED":
      return `Approved on ${timestamp}`;

    case "BP_REJECTED":
      return `Rejected on ${timestamp}`;

    case "BP_ADOPTED":
      return `Adopted on ${timestamp}`;

    case "USER_DELETED":
      return `User account deleted on ${timestamp}`;

    default:
      return `Activity recorded on ${timestamp}`;
  }
};

// ---------------- SMALL COMPONENTS ----------------

function Avatar({ name }) {
  return (
    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-100 text-sm font-bold text-emerald-800">
      {getInitials(name)}
    </div>
  );
}

function EventBadge({ eventType }) {
  const config = getEventConfig(eventType);
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${config.classes}`}
    >
      <Icon size={13} />
      {config.label}
    </span>
  );
}

function InfoItem({ label, value, icon: Icon }) {
  if (value === null || value === undefined || value === "") return null;

  return (
    <div className="min-w-0">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <div className="mt-1 flex min-w-0 items-center gap-2 text-sm font-medium text-slate-700">
        {Icon && <Icon size={14} className="shrink-0 text-slate-400" />}
        <span className="break-words">{value}</span>
      </div>
    </div>
  );
}

function DetailRow({ label, value }) {
  if (value === null || value === undefined || value === "") return null;

  return (
    <div className="flex flex-col gap-1 border-b border-slate-100 py-2 last:border-0 sm:flex-row sm:justify-between sm:gap-4">
      <span className="text-xs font-medium text-slate-500">{label}</span>

      <span className="break-words text-sm font-medium text-slate-800 sm:max-w-[65%] sm:text-right">
        {value}
      </span>
    </div>
  );
}

// ---------------- EVENT DETAILS ----------------

function ActivityDetails({ item }) {
  const details = item.details || {};
  const practice = item.practiceSnapshot || {};
  const config = getEventConfig(item.eventType);
  const Icon = config.icon;

  const showAdoption =
    item.eventType === "BP_ADOPTED" ||
    (item.eventType === "USER_DELETED" &&
      Array.isArray(details.adoptions) &&
      details.adoptions.length > 0);

  return (
    <details className="group mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2">
          <Layers3 size={16} className="text-emerald-600" />
          View complete activity details
        </span>

        <ChevronDown
          size={17}
          className="shrink-0 transition-transform group-open:rotate-180"
        />
      </summary>

      <div className="border-t border-slate-200 bg-white px-4 py-4">
        {/* ACTIVITY SUMMARY */}
        <div className="mb-4 rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
          <div className="flex items-start gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-emerald-700 shadow-sm">
              <Icon size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-bold text-emerald-900">
                {config.label}
              </p>

              <p className="mt-1 text-sm leading-relaxed text-emerald-800">
                {getActivityMessage(item)}
              </p>

              <p className="mt-1 text-xs text-emerald-700/70">
                {config.description}
              </p>
            </div>
          </div>
        </div>

        {/* REJECTION REASON */}
        {item.eventType === "BP_REJECTED" && (
          <div className="mb-4 rounded-lg border border-rose-100 bg-rose-50 p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-rose-600">
              Reason for Rejection
            </p>

            <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-rose-900">
              {details.reason ||
                practice.rejectReason ||
                "No rejection reason was provided."}
            </p>
          </div>
        )}

        {/* BEST PRACTICE INFORMATION */}
        {(practice.bpName || practice.planName || practice.category) && (
          <div className="rounded-xl border border-slate-200 p-4">
            <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Best Practice Information
            </h4>

            <div className="space-y-0">
              <DetailRow label="Best Practice" value={practice.bpName} />
              <DetailRow label="Plan Name" value={practice.planName} />
              <DetailRow label="Category" value={practice.category} />

              <DetailRow
                label="Status at the Time of Activity"
                value={practice.status}
              />

              {practice.reviewedAt && (
                <DetailRow
                  label="Reviewed On"
                  value={`${formatDate(practice.reviewedAt)} at ${formatTime(practice.reviewedAt)}`}
                />
              )}
            </div>
          </div>
        )}

        {/* ADOPTION INFORMATION */}
        {showAdoption && (
          <div className="mt-4 rounded-xl border border-violet-100 bg-violet-50/50 p-4">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-violet-700">
              Adoption Information
            </p>

            {(details.adoptions?.length ? details.adoptions : [details]).map(
              (adoption, index) => (
                <div
                  key={`${adoption.plant || "plant"}-${index}`}
                  className="mb-2 rounded-lg border border-violet-100 bg-white p-3 last:mb-0"
                >
                  <p className="text-sm font-bold text-slate-800">
                    {adoption.plant || "Plant information unavailable"}
                  </p>

                  {adoption.targetDate && (
                    <p className="mt-2 text-xs text-slate-600">
                      <span className="font-semibold">Target Date:</span>{" "}
                      {formatDate(adoption.targetDate)}
                    </p>
                  )}

                  {adoption.responsibility && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      <span className="font-semibold">Responsibility:</span>{" "}
                      {adoption.responsibility}
                    </p>
                  )}

                  {adoption.adoptedAt && (
                    <p className="mt-2 text-xs text-slate-500">
                      Adopted on {formatDate(adoption.adoptedAt)}
                    </p>
                  )}
                </div>
              ),
            )}
          </div>
        )}

        {/* USER DELETION INFORMATION */}
        {item.eventType === "USER_DELETED" && (
          <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50/60 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
              Account Deletion Information
            </p>

            {details.deletedAt && (
              <p className="mt-2 text-sm text-amber-900">
                Account deleted on {formatDate(details.deletedAt)} at{" "}
                {formatTime(details.deletedAt)}
              </p>
            )}

            {details.deletedBy?.name && (
              <p className="mt-2 text-sm text-amber-900">
                Deleted by {details.deletedBy.name}
                {details.deletedBy.email ? ` (${details.deletedBy.email})` : ""}
              </p>
            )}

            {details.relationship && (
              <p className="mt-2 text-xs leading-relaxed text-amber-800">
                {details.relationship.submittedByUser
                  ? "This user originally submitted this best practice. "
                  : ""}
                {details.relationship.adoptedByUser
                  ? "This user had adopted this best practice."
                  : ""}
              </p>
            )}
          </div>
        )}

        {/* UPLOADED FILE */}
        {details.fileName && (
          <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Uploaded Attachment
            </p>

            <p className="mt-1 break-words text-sm font-medium text-slate-700">
              {details.fileName}
            </p>
          </div>
        )}

        {/* DESCRIPTION */}
        {practice.description && (
          <div className="mt-4 rounded-lg bg-slate-50 p-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Best Practice Description
            </p>

            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
              {practice.description}
            </p>
          </div>
        )}
      </div>
    </details>
  );
}

// ---------------- HISTORY CARD ----------------

function HistoryCard({ item, index }) {
  const user = item.userSnapshot || {};
  const actor = item.actorSnapshot;
  const practice = item.practiceSnapshot || {};

  return (
    <article
      className="group relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-900/[0.04] sm:p-5"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3 sm:flex-1">
          <Avatar name={user.name} />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="truncate text-sm font-bold text-slate-900">
                {user.name || "Unknown user"}
              </h3>

              <EventBadge eventType={item.eventType} />
            </div>

            <p className="mt-1 break-all text-xs text-slate-500">
              {user.email || "Email not available"}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays size={13} />
                {getActivityMessage(item)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2 self-start rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">
          <User size={15} className="text-emerald-600" />
          {user.role || "User"}
        </div>
      </div>

      {/* PRACTICE SUMMARY */}
      <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-slate-100 bg-slate-50/70 p-3 sm:grid-cols-2 lg:grid-cols-3">
        <InfoItem
          label="Best Practice"
          value={practice.bpName || "Practice information unavailable"}
          icon={FileText}
        />

        <InfoItem label="Plan Name" value={practice.planName} icon={Layers3} />

        <InfoItem label="Category" value={practice.category} icon={Activity} />
      </div>

      {/* ACTOR INFORMATION */}
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Activity performed by
          </p>

          <p className="mt-1 truncate text-sm font-semibold text-slate-700">
            {actor?.name || "Not available"}
          </p>

          {actor?.email && (
            <p className="truncate text-xs text-slate-400">{actor.email}</p>
          )}
        </div>

        <EventBadge eventType={item.eventType} />
      </div>

      <ActivityDetails item={item} />
    </article>
  );
}

// ---------------- SKELETON ----------------

function HistorySkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
        >
          <div className="flex gap-3">
            <div className="h-10 w-10 rounded-xl bg-slate-100" />

            <div className="flex-1 space-y-2">
              <div className="h-4 w-40 rounded bg-slate-100" />
              <div className="h-3 w-56 max-w-full rounded bg-slate-100" />
            </div>
          </div>

          <div className="mt-5 h-20 rounded-xl bg-slate-100" />
          <div className="mt-4 h-10 rounded-xl bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

// ---------------- EMPTY STATE ----------------

function EmptyState({ filtered, onClear }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
        <History size={30} />
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-900">
        {filtered ? "No matching history found" : "No BP history yet"}
      </h3>

      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
        {filtered
          ? "Try changing your filters or clear them to see all available activities."
          : "BP submissions, approvals, rejections and adoptions will appear here as they happen."}
      </p>

      {filtered && (
        <button
          onClick={onClear}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          <X size={15} />
          Clear filters
        </button>
      )}
    </div>
  );
}

// ---------------- MAIN PAGE ----------------

export default function BPHistoryPage() {
  // Filter dropdown states
  const [eventType, setEventType] = useState("");
  const [userInput, setUserInput] = useState("");
  const [practiceInput, setPracticeInput] = useState("");

  const [filters, setFilters] = useState({
    eventType: "",
    user: "",
    practice: "",
  });

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  // USER API
  const {
    data: usersData,
    isLoading: usersLoading,
    isError: usersError,
  } = useGetUsersQuery();

  // BEST PRACTICE API
  const {
    data: practicesData,
    isLoading: practicesLoading,
    isError: practicesError,
  } = useGetAdminPracticesQuery("all");

  // Normalize API responses
  const users = extractArray(usersData, ["users", "items", "results"]);

  const practices = extractArray(practicesData, [
    "practices",
    "items",
    "results",
  ]);

  // HISTORY API
  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetAdminHistoryQuery({
      ...filters,
      page,
      limit,
    });

  const items = data?.items || [];
  const pagination = data?.pagination || {};

  const totalItems = pagination.totalItems || 0;
  const totalPages = pagination.totalPages || 0;

  const hasFilters = Boolean(
    filters.eventType || filters.user || filters.practice,
  );

  // Apply filters
  const applyFilters = (e) => {
    e.preventDefault();

    setPage(1);

    setFilters({
      eventType,
      user: userInput,
      practice: practiceInput,
    });
  };

  // Clear all filters
  const clearFilters = () => {
    setEventType("");
    setUserInput("");
    setPracticeInput("");

    setPage(1);

    setFilters({
      eventType: "",
      user: "",
      practice: "",
    });
  };

  // When user changes, reset selected BP.
  const handleUserChange = (value) => {
    setUserInput(value);
    setPracticeInput("");
  };

  const changePage = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages) return;
    setPage(nextPage);
  };

  return (
    <main className="min-h-screen bg-slate-50/80 px-3 py-5 sm:px-5 sm:py-7 lg:px-7">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* HEADER */}
        <section className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-700 p-5 text-white shadow-xl shadow-emerald-900/10 sm:p-7 lg:p-8">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-teal-300/10 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-50 backdrop-blur">
                <ShieldCheck size={14} />
                ADMINISTRATION • RECORD MANAGEMENT
              </div>

              <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                BP History
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
                Track every best practice activity, from submission and approval
                to adoption and permanent user records.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur sm:h-16 sm:w-16">
                <History size={31} strokeWidth={1.6} />
              </div>

              <div>
                <p className="text-xs font-medium text-emerald-100">
                  Total recorded events
                </p>

                <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {isLoading ? "—" : totalItems.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </div>

          <div className="relative mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-xs text-emerald-50/90">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} />
              Permanent BP records
            </span>

            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={14} />
              Timestamp tracking
            </span>

            <span className="inline-flex items-center gap-1.5">
              <User size={14} />
              User activity snapshots
            </span>
          </div>
        </section>

        {/* SUMMARY */}
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Total Records
              </span>

              <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                <Layers3 size={17} />
              </span>
            </div>

            <p className="mt-3 text-2xl font-extrabold text-slate-900">
              {isLoading ? "—" : totalItems.toLocaleString("en-IN")}
            </p>

            <p className="mt-1 text-[11px] text-slate-400">
              All matching records
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Submissions
              </span>

              <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <FileText size={17} />
              </span>
            </div>

            <p className="mt-3 text-2xl font-extrabold text-slate-900">
              {items.filter((i) => i.eventType === "BP_SUBMITTED").length}
            </p>

            <p className="mt-1 text-[11px] text-slate-400">On this page</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Approvals
              </span>

              <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-50 text-teal-600">
                <BadgeCheck size={17} />
              </span>
            </div>

            <p className="mt-3 text-2xl font-extrabold text-slate-900">
              {items.filter((i) => i.eventType === "BP_ACCEPTED").length}
            </p>

            <p className="mt-1 text-[11px] text-slate-400">On this page</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Adoptions
              </span>

              <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-50 text-violet-600">
                <UserCheck size={17} />
              </span>
            </div>

            <p className="mt-3 text-2xl font-extrabold text-slate-900">
              {items.filter((i) => i.eventType === "BP_ADOPTED").length}
            </p>

            <p className="mt-1 text-[11px] text-slate-400">On this page</p>
          </div>
        </section>

        {/* FILTERS */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
                <Filter size={18} className="text-emerald-600" />
                Filter BP History
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Select a user and best practice to find related activities.
              </p>
            </div>

            <button
              onClick={() => refetch()}
              disabled={isFetching}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:opacity-50"
            >
              <RefreshCw
                size={14}
                className={isFetching ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>

          <form onSubmit={applyFilters}>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
              {/* EVENT DROPDOWN */}
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-600">
                  Activity Type
                </label>

                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                >
                  {EVENT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* USER DROPDOWN */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <Users size={14} className="text-emerald-600" />
                  Select User
                </label>

                <select
                  value={userInput}
                  onChange={(e) => handleUserChange(e.target.value)}
                  disabled={usersLoading || usersError}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:bg-slate-50"
                >
                  <option value="">
                    {usersLoading
                      ? "Loading users..."
                      : usersError
                        ? "Unable to load users"
                        : "All Users"}
                  </option>

                  {users.map((user) => {
                    const id = getRecordId(user);

                    if (!id) return null;

                    return (
                      <option key={id} value={id}>
                        {getUserName(user)}
                        {user.email ? ` — ${user.email}` : ""}
                      </option>
                    );
                  })}
                </select>

                {usersError && (
                  <p className="mt-1 text-[11px] text-rose-600">
                    Could not fetch users. Please refresh.
                  </p>
                )}
              </div>

              {/* BP DROPDOWN */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <FileText size={14} className="text-emerald-600" />
                  Select Best Practice
                </label>

                <select
                  value={practiceInput}
                  onChange={(e) => setPracticeInput(e.target.value)}
                  disabled={!userInput || practicesLoading || practicesError}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:cursor-not-allowed disabled:bg-slate-50"
                >
                  <option value="">
                    {!userInput
                      ? "Select user first"
                      : practicesLoading
                        ? "Loading best practices..."
                        : practicesError
                          ? "Unable to load best practices"
                          : "All Best Practices"}
                  </option>

                  {practices.map((practice) => {
                    const id = getRecordId(practice);

                    if (!id) return null;

                    const subtitle = getPracticeSubtitle(practice);

                    return (
                      <option key={id} value={id}>
                        {getPracticeName(practice)}
                        {subtitle ? ` — ${subtitle}` : ""}
                      </option>
                    );
                  })}
                </select>

                {practicesError && userInput && (
                  <p className="mt-1 text-[11px] text-rose-600">
                    Could not fetch best practices. Please refresh.
                  </p>
                )}
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex items-end gap-2">
                <button
                  type="submit"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 text-sm font-bold text-white shadow-md shadow-emerald-600/15 transition hover:-translate-y-0.5 hover:from-emerald-700 hover:to-teal-700"
                >
                  <Search size={16} />
                  Apply Filters
                </button>

                <button
                  type="button"
                  onClick={clearFilters}
                  title="Clear filters"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                >
                  <X size={17} />
                </button>
              </div>
            </div>
          </form>

          {/* ACTIVE FILTERS */}
          {hasFilters && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
              <span className="text-xs font-medium text-slate-400">
                Active filters:
              </span>

              {filters.eventType && (
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {getEventConfig(filters.eventType).label}
                </span>
              )}

              {filters.user && (
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  User:{" "}
                  {getUserName(
                    users.find((user) => getRecordId(user) === filters.user) ||
                      {},
                  )}
                </span>
              )}

              {filters.practice && (
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                  BP:{" "}
                  {getPracticeName(
                    practices.find(
                      (practice) => getRecordId(practice) === filters.practice,
                    ) || {},
                  )}
                </span>
              )}

              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-rose-600 hover:text-rose-700"
              >
                Clear all
              </button>
            </div>
          )}
        </section>

        {/* HISTORY LIST */}
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-slate-900">
                <Activity size={20} className="text-emerald-600" />
                Activity Timeline
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Permanent records of best practice activities.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="history-limit"
                className="text-xs font-medium text-slate-500"
              >
                Show
              </label>

              <select
                id="history-limit"
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
                className="h-9 rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold text-slate-700 outline-none focus:border-emerald-500"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>

              <span className="text-xs text-slate-500">per page</span>
            </div>
          </div>

          {isFetching && !isLoading && (
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-emerald-700">
              <RefreshCw size={13} className="animate-spin" />
              Updating history...
            </div>
          )}

          {isLoading ? (
            <HistorySkeleton />
          ) : isError ? (
            <div className="rounded-2xl border border-rose-200 bg-white p-8 text-center">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-rose-50 text-rose-600">
                <XCircle size={24} />
              </div>

              <h3 className="mt-4 font-bold text-slate-900">
                Unable to load BP history
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {error?.data?.message ||
                  "Something went wrong while fetching records."}
              </p>

              <button
                onClick={() => refetch()}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                <RefreshCw size={15} />
                Try again
              </button>
            </div>
          ) : items.length === 0 ? (
            <EmptyState filtered={hasFilters} onClear={clearFilters} />
          ) : (
            <>
              <div className="space-y-4">
                {items.map((item, index) => (
                  <div key={item._id || `${item.eventType}-${index}`}>
                    <HistoryCard item={item} index={index} />
                  </div>
                ))}
              </div>

              {/* PAGINATION */}
              <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs font-medium text-slate-500">
                  Showing{" "}
                  <span className="font-bold text-slate-800">
                    {totalItems === 0 ? 0 : (page - 1) * limit + 1}
                    {"–"}
                    {Math.min(page * limit, totalItems)}
                  </span>{" "}
                  of{" "}
                  <span className="font-bold text-slate-800">{totalItems}</span>{" "}
                  records
                </p>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <button
                    onClick={() => changePage(page - 1)}
                    disabled={!pagination.hasPrevPage || isFetching}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft size={15} />
                    Previous
                  </button>

                  <span className="min-w-20 text-center text-xs font-bold text-slate-700">
                    Page {page} of {Math.max(totalPages, 1)}
                  </span>

                  <button
                    onClick={() => changePage(page + 1)}
                    disabled={!pagination.hasNextPage || isFetching}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </>
          )}
        </section>

        {/* FOOTER NOTE */}
        <div className="flex flex-col gap-2 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50/80 to-teal-50/80 p-4 sm:flex-row sm:items-center">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-emerald-700 shadow-sm">
            <ShieldCheck size={18} />
          </div>

          <div>
            <p className="text-xs font-bold text-emerald-900">
              Permanent history protection
            </p>

            <p className="mt-0.5 text-xs leading-relaxed text-emerald-800/80">
              These records are fetched from PracticeHistory. Unlike the 30-day
              audit logs, this collection has no automatic TTL expiry.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
