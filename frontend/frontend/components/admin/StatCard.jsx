// icon = JSX node, accent = classes for the icon box, tone = classes for the number
export default function StatCard({ label, value, icon, tone = 'text-slate-900', accent = 'bg-slate-100 text-slate-600' }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-900/5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className={`mt-1 text-3xl font-bold ${tone}`}>{value ?? '–'}</p>
        </div>
        <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${accent}`}>{icon}</div>
      </div>
    </div>
  );
}
