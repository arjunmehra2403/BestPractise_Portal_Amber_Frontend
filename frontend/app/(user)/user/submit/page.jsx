import PageHeader from '@/components/common/PageHeader';
import SubmitPracticeForm from '@/components/user/SubmitPracticeForm';

const TIPS = [
  'Use a clear, specific BP name.',
  'Pick the category that matches the main benefit.',
  'Attach a PDF or Word file with before/after details.',
  'Keep the file under 10MB.',
];

export default function SubmitPracticePage() {
  return (
    <>
      <PageHeader title="Submit Best Practice" subtitle="Once approved by an admin, it will appear in everyone's News Feed" />
      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <SubmitPracticeForm />
        <aside className="card h-fit bg-gradient-to-br from-emerald-50 to-white p-5">
          <p className="font-semibold text-slate-900">Tips for a great submission</p>
          <ul className="mt-3 space-y-3">
            {TIPS.map(t => (
              <li key={t} className="flex gap-3 text-sm text-slate-600">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-600 text-[11px] text-white">✓</span>{t}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </>
  );
}
