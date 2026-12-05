'use client';
import { useState } from 'react';
import Modal from '@/components/common/Modal';
import { useAdoptPracticeMutation } from '@/store/api/practiceApi';
import { PLANTS } from '@/lib/constants';
import { todayISO } from '@/lib/utils';
import { run } from '@/lib/notify';

export default function AdoptModal({ practice, onClose }) {
  const [form, setForm] = useState({ plant: PLANTS[0], targetDate: '', responsibility: '' });
  const [adopt, { isLoading }] = useAdoptPracticeMutation();
  const set = key => e => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const ok = await run(adopt({ id: practice._id, ...form }), 'Best practice accepted for implementation');
    if (ok) onClose();
  };

  return (
    <Modal title="Implementation details" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <p className="text-sm text-slate-500">{practice.bpName}</p>
        <select className="inp" value={form.plant} onChange={set('plant')}>
          {PLANTS.map(p => <option key={p} className="bg-white text-slate-800">{p}</option>)}
        </select>
        <input className="inp" type="date" required min={todayISO()} value={form.targetDate} onChange={set('targetDate')} />
        <input className="inp" placeholder="Responsibility (person / department)" required maxLength={120}
          value={form.responsibility} onChange={set('responsibility')} />
        <button className="btn w-full" disabled={isLoading}>{isLoading ? 'Saving…' : 'Confirm'}</button>
      </form>
    </Modal>
  );
}
