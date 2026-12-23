import Link from "next/link";
import Avatar from "@/components/common/Avatar";
import Badge from "@/components/common/Badge";
import { CATEGORY_STYLE } from "@/lib/constants";
import { formatDate, formatDateTime } from "@/lib/utils";

const TH =
  "px-4 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-[#445fa0]";

export default function AdoptionTable({ items }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-[#445fa0]/15 bg-white shadow-sm transition duration-200 hover:shadow-md hover:shadow-[#445fa0]/5">
      <table className="w-full min-w-[820px] text-sm">
        <thead className="border-b border-[#445fa0]/15 bg-[#EEF2FA]/70">
          <tr>
            <th className={TH}>User</th>
            <th className={TH}>Best practice</th>
            <th className={TH}>Plant</th>
            <th className={TH}>Responsibility</th>
            <th className={TH}>Target date</th>
            <th className={TH}>Accepted on</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#445fa0]/10">
          {items.map((a, i) => (
            <tr
              key={`${a.practiceId}-${a.user?._id}-${i}`}
              className="transition-colors duration-200 hover:bg-[#F1F4FA]/70"
            >
              {/* User */}
              <td className="px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <Avatar name={a.user?.name} size="h-9 w-9" />

                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#25365e]">
                      {a.user?.name || "Deleted user"}
                    </p>

                    <p className="truncate text-xs text-slate-500">
                      {a.user?.email}
                    </p>
                  </div>
                </div>
              </td>

              {/* Best Practice */}
              <td className="px-4 py-3.5">
                <Link
                  href={`/admin/practices/${a.practiceId}`}
                  className="font-semibold text-[#25365e] transition-colors duration-200 hover:text-[#445fa0]"
                >
                  {a.bpName}
                </Link>

                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-500">
                    Plan: {a.planName}
                  </span>

                  <Badge className={CATEGORY_STYLE[a.category]}>
                    {a.category}
                  </Badge>
                </div>
              </td>

              {/* Plant */}
              <td className="px-4 py-3.5">
                <span className="inline-flex rounded-md border border-[#445fa0]/20 bg-gradient-to-r from-[#2c3f6f] to-[#445fa0] px-2.5 py-1 text-xs font-semibold text-white shadow-sm shadow-[#445fa0]/10">
                  {a.plant}
                </span>
              </td>

              {/* Responsibility */}
              <td className="px-4 py-3.5 font-medium text-slate-700">
                {a.responsibility}
              </td>

              {/* Target Date */}
              <td className="px-4 py-3.5 font-medium text-slate-700">
                {formatDate(a.targetDate)}
              </td>

              {/* Accepted On */}
              <td className="px-4 py-3.5 text-xs font-medium text-slate-500">
                {formatDateTime(a.adoptedAt)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
