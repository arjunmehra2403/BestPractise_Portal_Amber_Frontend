'use client';
import { useState } from 'react';
import Modal from '@/components/common/Modal';

export default function RejectModal({ practice, loading, onConfirm, onClose }) {
  const [reason, setReason] = useState('');
  return (
    <Modal title="Reject best practice" onClose={onClose}>
      <p className="mb-3 text-sm text-slate-500">{practice.bpName} — the reason will be shown to the user.</p>
      <textarea className="inp" rows={4} maxLength={500} placeholder="Write the reason…" value={reason} onChange={e => setReason(e.target.value)} />
      <button className="btn mt-3 w-full" disabled={!reason.trim() || loading} onClick={() => onConfirm(reason.trim())}>
        {loading ? 'Rejecting…' : 'Reject'}
      </button>
    </Modal>
  );
}
