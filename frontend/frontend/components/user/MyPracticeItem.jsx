import PracticeCard from '@/components/practice/PracticeCard';
import StatusBadge from '@/components/practice/StatusBadge';

const NOTE = {
  pending: 'Your practice is waiting for admin review.',
  accepted: 'Approved — it is now visible in the News Feed.',
};

export default function MyPracticeItem({ practice }) {
  const rejected = practice.status === 'rejected';
  return (
    <div className="space-y-2">
      <div className={`flex flex-wrap items-center gap-3 rounded-xl border px-4 py-3 ${rejected ? 'border-rose-100 bg-rose-50' : 'border-slate-200 bg-white'}`}>
        <StatusBadge status={practice.status} />
        <span className={`text-sm ${rejected ? 'text-rose-700' : 'text-slate-600'}`}>
          {rejected ? `Reason: ${practice.rejectReason}` : NOTE[practice.status]}
        </span>
      </div>
      <PracticeCard practice={practice} authorName="You" />
    </div>
  );
}
