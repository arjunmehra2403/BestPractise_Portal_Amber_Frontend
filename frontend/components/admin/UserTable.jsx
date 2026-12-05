'use client';
import { useState } from 'react';
import Badge from '@/components/common/Badge';
import Avatar from '@/components/common/Avatar';
import ResetPasswordModal from './ResetPasswordModal';
import { useUpdateUserMutation } from '@/store/api/adminApi';
import { run } from '@/lib/notify';

export default function UserTable({ users }) {
  const [resetFor, setResetFor] = useState(null);
  const [update, { isLoading }] = useUpdateUserMutation();
  const toggle = u => run(update({ id: u._id, active: !u.active }), u.active ? 'User disabled' : 'User enabled');

  return (
    <>
      <div className="card divide-y divide-slate-100">
        {users.map(u => (
          <div key={u._id} className="flex flex-wrap items-center gap-3 p-4">
            <Avatar name={u.name} size="h-10 w-10" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-slate-900">{u.name}</p>
              <p className="truncate text-xs text-slate-500">{u.email}</p>
            </div>
            <Badge className="bg-emerald-50 capitalize text-emerald-700">{u.role}</Badge>
            <Badge className={u.active ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'}>{u.active ? 'Active' : 'Disabled'}</Badge>
            <button className="btn-ghost" disabled={isLoading} onClick={() => toggle(u)}>{u.active ? 'Disable' : 'Enable'}</button>
            <button className="btn-ghost" onClick={() => setResetFor(u)}>Reset password</button>
          </div>
        ))}
      </div>
      {resetFor && <ResetPasswordModal user={resetFor} onClose={() => setResetFor(null)} />}
    </>
  );
}
