import { Armchair, Clock, MapPin, Phone, Users } from 'lucide-react';
import { AppButton } from '../../../core/widgets/AppButton.jsx';
import { AppCard } from '../../../core/widgets/AppCard.jsx';
import { StatusPill } from '../../../core/widgets/StatusPill.jsx';

function StatBox({ label, value, hint, icon: Icon }) {
  return (
    <AppCard className="p-3 sm:p-4">
      <div className="flex items-center justify-between gap-1.5 text-muted">
        <span className="text-[11px] font-medium sm:text-xs">{label}</span>
        <Icon className="h-3.5 w-3.5 shrink-0 text-accent sm:h-4 sm:w-4" />
      </div>
      <p className="tabular-nums mt-1 text-lg font-bold text-ink sm:text-2xl">{value}</p>
      {hint && <p className="mt-0.5 text-[10px] text-muted sm:text-[11px]">{hint}</p>}
    </AppCard>
  );
}

export function HeroLiveBoard({ salon, liveStats, onOpenBooking }) {
  const runningList = liveStats?.runningSerials || [];
  const runningText =
    runningList.length > 0 ? runningList.map((s) => `#${s.serialNumber}`).join(', ') : 'নেই';
  const isClosed = salon?.status === 'closed';

  return (
    <section id="top" className="mx-auto max-w-6xl px-4 pt-4 pb-5 sm:px-6 sm:pt-8">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill status={salon?.status || 'open'} />
            {salon?.status === 'break' && salon?.breakNote && (
              <span className="text-[11px] font-medium text-accent sm:text-xs">{salon.breakNote}</span>
            )}
          </div>

          <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {salon?.name || 'সেলুন স্টুডিও'}
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-sm">
            {salon?.tagline || 'এখন কয়টি সিট খালি আছে, রেট কত এবং লাইভ সিরিয়াল দেখে সহজেই সিরিয়াল দিন।'}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] text-muted sm:text-xs">
            {salon?.address && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {salon.address}
              </span>
            )}
            {salon?.phone && (
              <a href={`tel:${salon.phone}`} className="inline-flex items-center gap-1 hover:text-ink">
                <Phone className="h-3.5 w-3.5 text-accent" />
                {salon.phone}
              </a>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <AppButton onClick={onOpenBooking} disabled={isClosed} className="w-full sm:w-auto">
              {isClosed ? 'বুকিং বন্ধ' : 'সিরিয়াল নিন'}
            </AppButton>
            <a
              href="#track-serial"
              className="inline-flex min-h-[38px] w-full items-center justify-center rounded-xl border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent/60 hover:bg-card sm:min-h-[42px] sm:w-auto sm:px-4 sm:text-sm"
            >
              আপনার সিরিয়াল
            </a>
          </div>
          <p className="mt-2.5 text-[11px] text-muted sm:text-xs">
            অনলাইনে কোনো পেমেন্ট লাগবে না — কাজ শেষে দোকানে ক্যাশ, বিকাশ বা নগদে পেমেন্ট করুন।
          </p>
        </div>

        <div className="lg:col-span-5">
          {salon?.coverUrl ? (
            <div className="relative overflow-hidden rounded-2xl border border-accent/35 bg-surface p-1.5 shadow-lg">
              <img src={salon.coverUrl} alt={salon.name} className="h-44 w-full rounded-xl object-cover sm:h-64" />
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:grid-cols-4 sm:gap-4">
        <StatBox
          label="খালি সিট"
          value={`${liveStats?.availableSeats ?? 0} / ${liveStats?.totalSeats ?? 0}`}
          hint="এখনই বসা যাবে"
          icon={Armchair}
        />
        <StatBox
          label="চলমান সিরিয়াল"
          value={runningText}
          hint={runningList.length > 0 ? 'এখন চেয়ারে আছেন' : 'এখনো কেউ বসেননি'}
          icon={Clock}
        />
        <StatBox
          label="অপেক্ষমাণ সিরিয়াল"
          value={liveStats?.waitingCount ?? 0}
          hint="জন লাইনে আছেন"
          icon={Users}
        />
        <StatBox
          label="ডিউটিতে স্টাইলিস্ট"
          value={liveStats?.activeBarbers ?? 0}
          hint="আজকে কাজে আছেন"
          icon={Users}
        />
      </div>
    </section>
  );
}
