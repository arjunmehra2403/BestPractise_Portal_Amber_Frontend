"use client";
import PageHeader from "@/components/common/PageHeader";
import QueryState from "@/components/common/QueryState";
import CreateUserForm from "@/components/admin/CreateUserForm";
import UserTable from "@/components/admin/UserTable";
import { useGetUsersQuery } from "@/store/api/adminApi";

export default function UserManagementPage() {
  const query = useGetUsersQuery();

  return (
    <div className="space-y-6">
      <PageHeader
        title="User Management"
        subtitle="Create users, enable or disable accounts and reset passwords"
      />

      <div className="grid items-start gap-6 xl:grid-cols-[360px_1fr]">
        <div className="xl:sticky xl:top-6">
          <CreateUserForm />
        </div>

        <div className="min-w-0">
          <QueryState
            query={query}
            isEmpty={!query.data?.length}
            emptyText="No users yet."
          >
            <UserTable users={query.data ?? []} />
          </QueryState>
        </div>
      </div>
    </div>
  );
}
