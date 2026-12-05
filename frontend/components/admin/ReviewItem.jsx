'use client';
import { useState } from 'react';
import PracticeCard from '@/components/practice/PracticeCard';
import StatusBadge from '@/components/practice/StatusBadge';
import RejectModal from './RejectModal';
import { useReviewPracticeMutation } from '@/store/api/adminApi';
import { run } from '@/lib/notify';

export default function ReviewItem({ practice }) {
  const [rejecting, setRejecting] = useState(false);
  const [review, { isLoading }] = useReviewPracticeMutation();

  const accept = () => run(review({ id: practice._id, action: 'accept' }), 'Practice accepted');
  const reject = async reason => {
    const ok = await run(review({ id: practice._id, action: 'reject', reason }), 'Practice rejected');
    if (ok) setRejecting(false);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge status={practice.status} />
        <span className="text-xs text-slate-500">{practice.author?.email}</span>
        {practice.status === 'rejected' && <span className="text-sm text-rose-600">Reason: {practice.rejectReason}</span>}
      </div>
      <PracticeCard practice={practice}>
        {practice.status === 'pending' && (
          <div className="mt-4 flex gap-2 border-t border-slate-200 pt-4">
            <button className="btn" onClick={accept} disabled={isLoading}>✓ Accept</button>
            <button className="btn-danger" onClick={() => setRejecting(true)} disabled={isLoading}>✕ Reject</button>
          </div>
        )}
      </PracticeCard>
      {rejecting && <RejectModal practice={practice} loading={isLoading} onConfirm={reject} onClose={() => setRejecting(false)} />}
    </div>
  );
}
