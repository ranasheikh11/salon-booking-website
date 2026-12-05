import { getStatusMeta } from '../utils/formatters.js';

export function StatusPill({ status, customLabel = '', className = '' }) {
  const meta = getStatusMeta(status);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${meta.classes} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
      {customLabel || meta.label}
    </span>
  );
}
