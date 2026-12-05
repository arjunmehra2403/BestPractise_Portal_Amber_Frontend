// Reusable pagination. onChange(newPage)
export default function Pagination({ page, pages, total, onChange }) {
  if (!total) return null;
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-4 text-sm text-slate-600">
      <span>{total} result{total > 1 ? 's' : ''} · Page {page} of {pages || 1}</span>
      <div className="flex gap-2">
        <button className="btn-ghost" disabled={page <= 1} onClick={() => onChange(page - 1)}>← Previous</button>
        <button className="btn-ghost" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next →</button>
      </div>
    </div>
  );
}