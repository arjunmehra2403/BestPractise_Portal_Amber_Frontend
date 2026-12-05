import { formatDateTime } from '@/lib/utils';

const TONE = {
  BP_ACCEPTED: 'bg-emerald-50 text-emerald-700', BP_ADOPTED: 'bg-emerald-50 text-emerald-700', USER_ENABLED: 'bg-emerald-50 text-emerald-700',
  BP_REJECTED: 'bg-rose-50 text-rose-700', USER_DISABLED: 'bg-rose-50 text-rose-700',
  BP_SUBMITTED: 'bg-amber-50 text-amber-700', USER_PASSWORD_RESET: 'bg-amber-50 text-amber-700',
  USER_CREATED: 'bg-teal-50 text-teal-700', LOGIN: 'bg-slate-100 text-slate-600',
};

export default function AuditList({ logs }) {
  return (
    <div className="card divide-y divide-slate-100 overflow-hidden">
      {logs.map(a => (
        <div key={a._id} className="flex flex-wrap items-center gap-3 p-3 text-sm transition hover:bg-slate-50">
          <span className={`rounded-md px-2 py-0.5 text-xs font-semibold ${TONE[a.action] || 'bg-slate-100 text-slate-600'}`}>{a.action.replaceAll('_', ' ')}</span>
          <span className="min-w-0 flex-1 truncate text-slate-800">
            {a.target}{a.meta?.reason && <i className="text-slate-500"> — {a.meta.reason}</i>}
          </span>
          <span className="text-slate-600">{a.actor?.name}</span>
          <span className="text-xs text-slate-500">{formatDateTime(a.createdAt)}</span>
        </div>
      ))}
    </div>
  );
}
