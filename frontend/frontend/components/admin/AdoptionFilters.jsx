'use client';
import { PLANTS } from '@/lib/constants';

const PLANT_TABS = [{ label: 'All plants', value: '' }, ...PLANTS.map(p => ({ label: p, value: p }))];

// filters = { plant, user }, adopters = [{ _id, name, total }]
export default function AdoptionFilters({ filters, adopters = [], onChange }) {
  const active = filters.plant || filters.user;
  return (
    <div className="card mb-5 flex flex-wrap items-center gap-3 p-4">
      <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1">
        {PLANT_TABS.map(t => (
          <button key={t.label} onClick={() => onChange({ plant: t.value })}
            className={`rounded-lg px-4 py-1.5 text-sm font-medium transition ${filters.plant === t.value ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow' : 'text-slate-600 hover:bg-white'}`}>
            {t.label}
          </button>
        ))}
      </div>
      <select className="inp max-w-xs" value={filters.user} onChange={e => onChange({ user: e.target.value })} aria-label="Filter by user">
        <option value="">All users</option>
        {adopters.map(a => <option key={a._id} value={a._id}>{a.name} ({a.total})</option>)}
      </select>
      {active && <button className="btn-ghost" onClick={() => onChange({ plant: '', user: '' })}>Clear filters</button>}
    </div>
  );
}