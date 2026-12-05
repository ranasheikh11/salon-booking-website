export function formatPrice(amount = 0) {
  return `৳${Number(amount || 0).toLocaleString('en-BD')}`;
}

export function formatDuration(minutes = 0) {
  return `${minutes} মিনিট`;
}

const DAY_BN = {
  Saturday: 'শনিবার',
  Sunday: 'রবিবার',
  Monday: 'সোমবার',
  Tuesday: 'মঙ্গলবার',
  Wednesday: 'বুধবার',
  Thursday: 'বৃহস্পতিবার',
  Friday: 'শুক্রবার',
};

export function formatDayBn(day) {
  return DAY_BN[day] || day;
}

const STATUS_META = {
  open: { label: 'খোলা আছে', classes: 'bg-emerald-950/70 text-emerald-300 border-emerald-700/50', dot: 'bg-emerald-400' },
  break: { label: 'বিরতি চলছে', classes: 'bg-amber-950/70 text-amber-300 border-amber-700/50', dot: 'bg-amber-400' },
  closed: { label: 'বন্ধ আছে', classes: 'bg-rose-950/70 text-rose-300 border-rose-700/50', dot: 'bg-rose-400' },
  available: { label: 'ফ্রি আছে', classes: 'bg-emerald-950/70 text-emerald-300 border-emerald-700/50', dot: 'bg-emerald-400' },
  busy: { label: 'ব্যস্ত', classes: 'bg-amber-950/70 text-amber-300 border-amber-700/50', dot: 'bg-amber-400' },
  occupied: { label: 'ব্যস্ত সিট', classes: 'bg-amber-950/70 text-amber-300 border-amber-700/50', dot: 'bg-amber-400' },
  off_today: { label: 'আজ ছুটিতে', classes: 'bg-surface text-muted border-line', dot: 'bg-muted' },
  maintenance: { label: 'মেরামত চলছে', classes: 'bg-surface text-muted border-line', dot: 'bg-muted' },
  waiting: { label: 'অপেক্ষায়', classes: 'bg-amber-950/70 text-amber-300 border-amber-700/50', dot: 'bg-amber-400' },
  in_seat: { label: 'সিটে আছেন', classes: 'bg-emerald-950/70 text-emerald-300 border-emerald-700/50', dot: 'bg-emerald-400' },
  completed: { label: 'সম্পন্ন', classes: 'bg-surface text-ink border-line', dot: 'bg-muted' },
  cancelled: { label: 'বাতিল', classes: 'bg-rose-950/70 text-rose-300 border-rose-700/50', dot: 'bg-rose-400' },
};

export function getStatusMeta(status) {
  return STATUS_META[status] || { label: status || 'অজানা', classes: 'bg-surface text-muted border-line', dot: 'bg-muted' };
}
