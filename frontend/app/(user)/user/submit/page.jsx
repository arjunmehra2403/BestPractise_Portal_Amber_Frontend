import PageHeader from "@/components/common/PageHeader";
import SubmitPracticeForm from "@/components/user/SubmitPracticeForm";

const TIPS = [
  "Use a clear, specific BP name.",
  "Pick the category that matches the main benefit.",
  "Attach a PDF or Word file with before/after details.",
  "Keep the file under 10MB.",
];

export default function SubmitPracticePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Submit Best Practice"
        subtitle="Once approved by an admin, it will appear in everyone's News Feed"
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        {/* Submit Form */}
        <div className="relative overflow-hidden rounded-2xl border border-[#445fa0]/15 bg-white shadow-sm transition duration-200 hover:shadow-lg hover:shadow-[#445fa0]/5">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2c3f6f] via-[#445fa0] to-[#ff0007]" />

          <div className="p-4 sm:p-5">
            <SubmitPracticeForm />
          </div>
        </div>

        {/* Submission Tips */}
        <aside className="relative h-fit overflow-hidden rounded-2xl border border-[#445fa0]/15 bg-white shadow-sm transition duration-200 hover:shadow-lg hover:shadow-[#445fa0]/10">
          {/* Top Gradient Accent */}
          <div className="h-1 bg-gradient-to-r from-[#2c3f6f] via-[#445fa0] to-[#ff0007]" />

          <div className="p-5">
            {/* Heading */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#445fa0]/15 bg-[#EEF2FA]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5 text-[#445fa0]"
                >
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                  <path d="M15.09 14a6 6 0 1 0-6.18 0c.57.36.96.96 1.09 1.62V17h4v-1.38c.13-.66.52-1.26 1.09-1.62Z" />
                </svg>
              </div>

              <div>
                <p className="text-sm font-bold text-[#25365e]">
                  Tips for a great submission
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Make your best practice stand out
                </p>
              </div>
            </div>

            {/* Tips List */}
            <ul className="mt-5 space-y-4">
              {TIPS.map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#2c3f6f] to-[#445fa0] text-[11px] font-bold text-white shadow-sm shadow-[#445fa0]/20">
                    ✓
                  </span>

                  <span className="text-sm leading-relaxed text-slate-600">
                    {t}
                  </span>
                </li>
              ))}
            </ul>

            {/* Bottom Information */}
            <div className="mt-6 rounded-xl border border-[#445fa0]/15 bg-[#F2F5FC] p-3.5">
              <div className="flex items-start gap-2.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#ff0007]"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4" />
                  <path d="M12 8h.01" />
                </svg>

                <p className="text-xs leading-relaxed text-[#25365e]">
                  Provide accurate details and supporting documents to help
                  administrators review your submission.
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
