'use client';
import PageHeader from '@/components/common/PageHeader';
import QueryState from '@/components/common/QueryState';
import MyPracticeItem from '@/components/user/MyPracticeItem';
import { useGetMyPracticesQuery } from '@/store/api/practiceApi';

export default function MyPracticesPage() {
  const query = useGetMyPracticesQuery();
  return (
    <div className="w-full max-w-none">
      <PageHeader title="My Practices" subtitle="Track the status of the practices you have submitted" />
      <QueryState query={query} isEmpty={!query.data?.length} emptyText="You haven't submitted any best practice yet.">
        <div className="space-y-6">{query.data?.map(p => <MyPracticeItem key={p._id} practice={p} />)}</div>
      </QueryState>
    </div>
  );
}
