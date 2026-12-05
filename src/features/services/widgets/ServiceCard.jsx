import { Check, Clock, Plus } from 'lucide-react';
import { formatDuration, formatPrice } from '../../../core/utils/formatters.js';
import { AppCard } from '../../../core/widgets/AppCard.jsx';

export function ServiceCard({ service, selected, onToggle }) {
  return (
    <AppCard
      selected={selected}
      onClick={() => onToggle(service._id)}
      className="flex flex-col justify-between gap-3"
    >
      <div className="flex items-start gap-3">
        {service.imageUrl ? (
          <img
            src={service.imageUrl}
            alt={service.name}
            loading="lazy"
            className="h-14 w-14 shrink-0 rounded-xl border border-line object-cover"
          />
        ) : null}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-xs font-bold text-ink sm:text-sm">{service.name}</h3>
            <span className="tabular-nums shrink-0 text-xs font-bold text-accent sm:text-sm">
              {formatPrice(service.price)}
            </span>
          </div>
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-muted sm:text-xs">
            <Clock className="h-3 w-3 text-accent" />
            <span className="tabular-nums">{formatDuration(service.durationMinutes)}</span>
            <span>&bull;</span>
            <span>{service.category}</span>
          </p>
          {service.description && (
            <p className="mt-1 line-clamp-2 text-[11px] text-muted sm:text-xs">{service.description}</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-end border-t border-line pt-2">
        <span
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-0.5 text-[11px] font-semibold ${
            selected
              ? 'bg-accent text-accent-ink'
              : 'border border-line bg-surface text-ink'
          }`}
        >
          {selected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          {selected ? 'সিলেক্টেড' : 'সিলেক্ট করুন'}
        </span>
      </div>
    </AppCard>
  );
}
