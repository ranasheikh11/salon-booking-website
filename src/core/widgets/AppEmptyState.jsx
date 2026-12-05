import { Inbox } from 'lucide-react';
import { AppButton } from './AppButton.jsx';

export function AppEmptyState({
  icon: Icon = Inbox,
  title = 'এখনো কোনো তথ্য নেই',
  description = '',
  actionLabel = '',
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface px-5 py-10 text-center">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-accent">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted">{description}</p>}
      {actionLabel && onAction && (
        <AppButton variant="outline" className="mt-4" onClick={onAction}>
          {actionLabel}
        </AppButton>
      )}
    </div>
  );
}
