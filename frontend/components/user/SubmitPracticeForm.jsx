'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { useSubmitPracticeMutation } from '@/store/api/practiceApi';
import { CATEGORIES, MAX_FILE_SIZE } from '@/lib/constants';
import { run } from '@/lib/notify';

const EMPTY = { planName: '', bpName: '', category: CATEGORIES[0], description: '' };

export default function SubmitPracticeForm() {
  const router = useRouter();
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [submit, { isLoading }] = useSubmitPracticeMutation();
  const set = key => e => setForm({ ...form, [key]: e.target.value });

  const handleFile = e => {
    const f = e.target.files[0];
    if (f && f.size > MAX_FILE_SIZE) {
      toast.error('File must be smaller than 10MB');
      e.target.value = '';
      return setFile(null);
    }
    setFile(f || null);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!file) return toast.error('Please attach a PDF or document');
    const body = new FormData();
    Object.entries(form).forEach(([k, v]) => body.append(k, v));
    body.append('file', file);
    const ok = await run(submit(body), 'Submitted! Waiting for admin approval');
    if (ok) router.push('/user/my-practices');
  };

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-6">
      <input className="inp" placeholder="Plant name" required maxLength={120} value={form.planName} onChange={set('planName')} />
      <input className="inp" placeholder="BP Theme" required maxLength={160} value={form.bpName} onChange={set('bpName')} />
      <select className="inp" value={form.category} onChange={set('category')}>
        {CATEGORIES.map(c => <option key={c} className="bg-white text-slate-800">{c}</option>)}
      </select>
      <textarea className="inp" rows={4} maxLength={2000} placeholder="Description (optional)" value={form.description} onChange={set('description')} />
      <div>
        <input className="inp file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-100 file:px-3 file:py-1 file:text-emerald-700"
          type="file" accept=".pdf,.doc,.docx" onChange={handleFile} />
        <p className="mt-1 text-xs text-slate-500">PDF / DOC / DOCX · max 10MB</p>
      </div>
      <button className="btn w-full" disabled={isLoading}>{isLoading ? 'Uploading…' : 'Submit for approval'}</button>
    </form>
  );
}
