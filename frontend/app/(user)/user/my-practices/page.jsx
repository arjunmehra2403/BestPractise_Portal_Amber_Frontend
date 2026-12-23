"use client";

import PageHeader from "@/components/common/PageHeader";
import QueryState from "@/components/common/QueryState";
import MyPracticeItem from "@/components/user/MyPracticeItem";
import { useGetMyPracticesQuery } from "@/store/api/practiceApi";

export default function MyPracticesPage() {
  const query = useGetMyPracticesQuery();

  return (
    <div className="w-full max-w-none space-y-6">
      <PageHeader
        title="My Practices"
        subtitle="Track the status of the practices you have submitted"
      />

      <div className="relative overflow-hidden rounded-2xl border border-[#445fa0]/15 bg-white p-4 shadow-sm transition duration-200 hover:shadow-lg hover:shadow-[#445fa0]/5 sm:p-5">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2c3f6f] via-[#445fa0] to-[#ff0007]" />

        <QueryState
          query={query}
          isEmpty={!query.data?.length}
          emptyText="You haven't submitted any best practice yet."
        >
          <div className="space-y-5">
            {query.data?.map((p) => (
              <MyPracticeItem key={p._id} practice={p} />
            ))}
          </div>
        </QueryState>
      </div>
    </div>
  );
}
