
'use client';

import Link from 'next/link';
import PageHeader from '@/components/common/PageHeader';
import QueryState from '@/components/common/QueryState';
import StatCard from '@/components/admin/StatCard';
import StatusBadge from '@/components/practice/StatusBadge';

import {
  useGetAdminPracticesQuery,
  useGetUsersQuery,
} from '@/store/api/adminApi';

import { formatDateTime } from '@/lib/utils';

const Svg = ({ d }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const ICON = {
  pending: 'M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  accepted: 'M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  rejected: 'M9 9l6 6M15 9l-6 6M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  users: 'M16 20v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 18.5V20M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM20 20v-1.5a3.5 3.5 0 00-2.5-3.3M15.5 4.2a3.5 3.5 0 010 6.6',
};

export default function AdminOverviewPage() {
  // Fetch only the latest 5 pending practices
  const practices = useGetAdminPracticesQuery({
    page: 1,
    limit: 5,
    status: 'pending',
  });

  const users = useGetUsersQuery();

  // Backend returns global status counts in stats
  const stats = practices.data?.stats;

  const count = (status) => stats?.[status] ?? 0;

  // Backend returns paginated records inside items
  const pending = practices.data?.items ?? [];

  const totalUsers = Array.isArray(users.data)
    ? users.data.length
    : 0;

  return (
    <>
      <PageHeader
        title="Overview"
        subtitle="Best practice portal at a glance"
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<Svg d={ICON.pending} />}
          label="Pending review"
          value={count('pending')}
          tone="text-amber-600"
          accent="bg-amber-50 text-amber-600"
        />

        <StatCard
          icon={<Svg d={ICON.accepted} />}
          label="Accepted"
          value={count('accepted')}
          tone="text-emerald-600"
          accent="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          icon={<Svg d={ICON.rejected} />}
          label="Rejected"
          value={count('rejected')}
          tone="text-rose-600"
          accent="bg-rose-50 text-rose-600"
        />

        <StatCard
          icon={<Svg d={ICON.users} />}
          label="Total users"
          value={users.isSuccess ? totalUsers : '—'}
          accent="bg-teal-50 text-teal-600"
        />
      </div>

      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Waiting for your review
        </h2>

        <Link
          href="/admin/practices"
          className="text-sm font-medium text-emerald-700 transition hover:text-emerald-900"
        >
          View all →
        </Link>
      </div>

      <QueryState
        query={practices}
        isEmpty={!pending.length}
        emptyText="You're all caught up — there are no pending practices."
      >
        <div className="card divide-y divide-slate-100 overflow-hidden">
          {pending.map((p) => (
            <Link
              key={p._id}
              href="/admin/practices"
              className="flex items-center gap-3 p-4 transition hover:bg-emerald-50/60"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-slate-900">
                  {p.bpName}
                </p>

                <p className="text-xs text-slate-500">
                  {p.author?.name || 'Unknown user'} ·{' '}
                  {formatDateTime(p.createdAt)}
                </p>
              </div>

              <StatusBadge status={p.status} />
            </Link>
          ))}
        </div>
      </QueryState>
    </>
  );
}
