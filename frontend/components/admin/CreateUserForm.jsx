'use client';
import { useState } from 'react';
import { useCreateUserMutation } from '@/store/api/adminApi';
import { run } from '@/lib/notify';

const EMPTY = { name: '', email: '', password: '', role: 'user' };

export default function CreateUserForm() {
  const [form, setForm] = useState(EMPTY);
  const [create, { isLoading }] = useCreateUserMutation();
  const set = key => e => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    const ok = await run(create(form), 'User created');
    if (ok) setForm(EMPTY);
  };

  return (
    <form onSubmit={handleSubmit} className="card h-fit space-y-3 p-5">
      <h3 className="font-bold">Create user</h3>
      <input className="inp" placeholder="Full name" required value={form.name} onChange={set('name')} />
      <input className="inp" type="email" placeholder="email@ambergroupindia.com" required value={form.email} onChange={set('email')} />
      <input className="inp" type="password" placeholder="Password" required value={form.password} onChange={set('password')} autoComplete="new-password" />
      <p className="text-xs text-slate-500">Min 10 chars with upper, lower, number & symbol.</p>
      <select className="inp" value={form.role} onChange={set('role')}>
        <option className="bg-white text-slate-800" value="user">User</option>
        <option className="bg-white text-slate-800" value="admin">Admin</option>
      </select>
      <button className="btn w-full" disabled={isLoading}>{isLoading ? 'Creating…' : 'Create user'}</button>
    </form>
  );
}
