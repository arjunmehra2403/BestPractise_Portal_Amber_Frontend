'use client';
import PageHeader from '@/components/common/PageHeader';
import QueryState from '@/components/common/QueryState';
import CreateUserForm from '@/components/admin/CreateUserForm';
import UserTable from '@/components/admin/UserTable';
import { useGetUsersQuery } from '@/store/api/adminApi';

export default function UserManagementPage() {
  const query = useGetUsersQuery();
  return (
    <>
      <PageHeader title="User Management" subtitle="Create users, enable or disable accounts and reset passwords" />
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <CreateUserForm />
        <QueryState query={query} isEmpty={!query.data?.length} emptyText="No users yet.">
          <UserTable users={query.data ?? []} />
        </QueryState>
      </div>
    </>
  );
}
