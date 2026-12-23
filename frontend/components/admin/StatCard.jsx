// icon = JSX node, accent = classes for the icon box, tone = classes for the number

export default function StatCard({
  label,
  value,
  icon,
  tone = "text-[#25365e]",
  accent = "bg-[#EEF2FA] text-[#445fa0]",
}) {
  return (
    <div className="rounded-2xl border border-[#445fa0]/15 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-[#445fa0]/30 hover:shadow-lg hover:shadow-[#445fa0]/10">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>

          <p className={`mt-1 text-3xl font-bold ${tone}`}>{value ?? "–"}</p>
        </div>

        <div
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${accent}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}
