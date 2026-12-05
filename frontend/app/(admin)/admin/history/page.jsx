'use client';
import PageHeader from '@/components/common/PageHeader';
import QueryState from '@/components/common/QueryState';
import AuditList from '@/components/admin/AuditList';
import { useGetAuditQuery } from '@/store/api/adminApi';

export default function ActivityHistoryPage() {
  const query = useGetAuditQuery();
  return (
    <>
      <PageHeader title="Activity History" subtitle="Last 300 actions — who did what" />
      <QueryState query={query} isEmpty={!query.data?.length} emptyText="No activity yet.">
        <AuditList logs={query.data ?? []} />
      </QueryState>
    </>
  );
}
