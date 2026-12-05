'use client';
import { useState } from 'react';
import PageHeader from '@/components/common/PageHeader';
import QueryState from '@/components/common/QueryState';
import ReviewItem from '@/components/admin/ReviewItem';
import { useGetAdminPracticesQuery } from '@/store/api/adminApi';

const TABS = ['pending', 'accepted', 'rejected'];

export default function ReviewPracticesPage() {
  const [status, setStatus] = useState('pending');
  const query = useGetAdminPracticesQuery(status);

  return (
    <>
      <PageHeader title="Review Practices" subtitle="Review submitted best practices and accept or reject them" />
      <div className="mb-6 inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
        {TABS.map(t => (
          <button key={t} onClick={() => setStatus(t)}
            className={`rounded-lg px-5 py-2 text-sm font-medium capitalize transition ${status === t ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white' : 'text-slate-600 hover:bg-slate-50'}`}>
            {t}
          </button>
        ))}
      </div>
      <QueryState query={query} isEmpty={!query.data?.length} emptyText={`No ${status} practices.`}>
        <div className="space-y-6">{query.data?.map(p => <ReviewItem key={p._id} practice={p} />)}</div>
      </QueryState>
    </>
  );
}
