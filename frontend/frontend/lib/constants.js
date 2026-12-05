export const API_URL = process.env.NEXT_PUBLIC_API_URL;
export const CATEGORIES = ['Productivity Improvement', 'Quality Improvement', 'NVA Reduction', 'Others'];
export const PLANTS = ['DDN4', 'DDN5', 'DDN6'];
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const CATEGORY_STYLE = {
  'Productivity Improvement': 'bg-emerald-50 text-emerald-700',
  'Quality Improvement': 'bg-sky-50 text-sky-700',
  'NVA Reduction': 'bg-amber-50 text-amber-700',
  Others: 'bg-fuchsia-50 text-fuchsia-700',
};
export const STATUS_STYLE = {
  pending: 'bg-amber-50 text-amber-700',
  accepted: 'bg-emerald-50 text-emerald-700',
  rejected: 'bg-rose-50 text-rose-600',
};
