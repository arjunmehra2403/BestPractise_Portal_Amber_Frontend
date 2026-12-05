import Link from 'next/link';
import Avatar from '@/components/common/Avatar';
import Badge from '@/components/common/Badge';
import { CATEGORY_STYLE } from '@/lib/constants';
import { formatDate, formatDateTime } from '@/lib/utils';

const TH = 'px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500';

export default function AdoptionTable({ items }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[820px] text-sm">
        <thead className="border-b border-slate-100 bg-slate-50/70">
          <tr>
            <th className={TH}>User</th><th className={TH}>Best practice</th><th className={TH}>Plant</th>
            <th className={TH}>Responsibility</th><th className={TH}>Target date</th><th className={TH}>Accepted on</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.map((a, i) => (
            <tr key={`${a.practiceId}-${a.user?._id}-${i}`} className="transition hover:bg-emerald-50/40">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <Avatar name={a.user?.name} size="h-9 w-9" />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">{a.user?.name || 'Deleted user'}</p>
                    <p className="truncate text-xs text-slate-500">{a.user?.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <Link href={`/admin/practices/${a.practiceId}`} className="font-medium text-slate-900 transition hover:text-emerald-700">{a.bpName}</Link>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-500">Plan: {a.planName}</span>
                  <Badge className={CATEGORY_STYLE[a.category]}>{a.category}</Badge>
                </div>
              </td>
              <td className="px-4 py-3"><span className="rounded-md bg-slate-900/90 px-2.5 py-1 text-xs font-semibold text-white">{a.plant}</span></td>
              <td className="px-4 py-3 text-slate-700">{a.responsibility}</td>
              <td className="px-4 py-3 text-slate-700">{formatDate(a.targetDate)}</td>
              <td className="px-4 py-3 text-xs text-slate-500">{formatDateTime(a.adoptedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}