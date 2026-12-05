import { Armchair, User } from 'lucide-react';
import { AppButton } from '../../../core/widgets/AppButton.jsx';
import { AppCard } from '../../../core/widgets/AppCard.jsx';
import { StatusPill } from '../../../core/widgets/StatusPill.jsx';

export function BarberCard({ barber, onSelectBarber }) {
  const isOff = barber.dutyStatus === 'off_today';

  return (
    <AppCard className="flex flex-col justify-between gap-3">
      <div className="flex items-start gap-3">
        {barber.photoUrl ? (
          <img
            src={barber.photoUrl}
            alt={barber.name}
            loading="lazy"
            className="h-12 w-12 shrink-0 rounded-xl border border-accent/35 object-cover sm:h-14 sm:w-14 sm:rounded-2xl"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-muted sm:h-14 sm:w-14 sm:rounded-2xl">
            <User className="h-5 w-5 text-accent sm:h-6 sm:w-6" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <h3 className="truncate text-xs font-bold text-ink sm:text-sm">{barber.name}</h3>
            <StatusPill status={barber.dutyStatus} />
          </div>
          <p className="mt-0.5 text-[11px] font-medium text-accent sm:text-xs">{barber.specialty}</p>
          <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
            <span className="tabular-nums">{barber.experienceYears || 1}</span> বছরের অভিজ্ঞতা
            {barber.assignedSeat?.label ? (
              <span className="ml-2 inline-flex items-center gap-1">
                &bull; <Armchair className="h-3 w-3 text-accent" /> {barber.assignedSeat.label}
              </span>
            ) : null}
          </p>
        </div>
      </div>

      {barber.bio ? <p className="text-[11px] leading-relaxed text-muted sm:text-xs">{barber.bio}</p> : null}

      <AppButton variant="outline" size="sm" fullWidth disabled={isOff} onClick={() => onSelectBarber(barber._id)}>
        {isOff ? 'আজ ছুটিতে আছেন' : `${barber.name}-এর কাছে সিরিয়াল নিন`}
      </AppButton>
    </AppCard>
  );
}
