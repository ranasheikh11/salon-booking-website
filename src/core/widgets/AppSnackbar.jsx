import { useEffect } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const STYLES = {
  success: {
    box: 'border-emerald-700/60 bg-emerald-950 text-emerald-100',
    icon: CheckCircle2,
    iconColor: 'text-emerald-400',
  },
  error: {
    box: 'border-rose-700/60 bg-rose-950 text-rose-100',
    icon: AlertCircle,
    iconColor: 'text-rose-400',
  },
  info: {
    box: 'border-line bg-card text-ink',
    icon: Info,
    iconColor: 'text-accent',
  },
};

export function AppSnackbar({ open, type = 'info', message = '', onClose, duration = 4500 }) {
  useEffect(() => {
    if (!open || !duration) return undefined;
    const timer = setTimeout(() => onClose?.(), duration);
    return () => clearTimeout(timer);
  }, [open, duration, onClose]);

  if (!open || !message) return null;

  const meta = STYLES[type] || STYLES.info;
  const Icon = meta.icon;

  return (
    <div className="fixed right-4 bottom-20 left-4 z-50 mx-auto max-w-md sm:bottom-6 sm:left-auto">
      <div role="alert" className={`flex items-start gap-3 rounded-xl border px-4 py-3 shadow-xl ${meta.box}`}>
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${meta.iconColor}`} />
        <p className="flex-1 text-sm font-medium leading-snug">{message}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="নোটিফিকেশন বন্ধ করুন"
          className="rounded-lg p-1 text-muted hover:bg-white/10 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
