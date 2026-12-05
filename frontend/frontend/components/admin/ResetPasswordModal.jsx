'use client';
import { useState } from 'react';
import Modal from '@/components/common/Modal';
import { useUpdateUserMutation } from '@/store/api/adminApi';
import { run } from '@/lib/notify';

export default function ResetPasswordModal({ user, onClose }) {
  const [password, setPassword] = useState('');
  const [update, { isLoading }] = useUpdateUserMutation();

  const handleSubmit = async e => {
    e.preventDefault();
    const ok = await run(update({ id: user._id, password }), 'Password updated');
    if (ok) onClose();
  };

  return (
    <Modal title={`Reset password · ${user.name}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="inp" type="password" placeholder="New password" required value={password} onChange={e => setPassword(e.target.value)} autoComplete="new-password" />
        <button className="btn w-full" disabled={isLoading}>{isLoading ? 'Saving…' : 'Update password'}</button>
      </form>
    </Modal>
  );
}
