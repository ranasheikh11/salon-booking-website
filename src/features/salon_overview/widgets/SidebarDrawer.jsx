import {
  Armchair, Award, CalendarClock, Home, Images,
  ListOrdered, Phone, Scissors, Search, Star, Users, X,
} from 'lucide-react';
import { AppButton } from '../../../core/widgets/AppButton.jsx';
import { StatusPill } from '../../../core/widgets/StatusPill.jsx';

const NAV_ITEMS = [
  { id: 'top', label: 'হোম ও লাইভ স্ট্যাটাস', icon: Home },
  { id: 'seats', label: 'লাইভ সিট স্ট্যাটাস', icon: Armchair },
  { id: 'services', label: 'সার্ভিস ও রেট লিস্ট', icon: Scissors },
  { id: 'barbers', label: 'আমাদের অভিজ্ঞ স্টাইলিস্ট', icon: Users },
  { id: 'queue', label: 'লাইভ সিরিয়াল বোর্ড', icon: ListOrdered },
  { id: 'track-serial', label: 'আপনার সিরিয়াল দেখুন', icon: Search },
  { id: 'schedule', label: 'সময়সূচি ও ঠিকানা', icon: CalendarClock },
  { id: 'reviews', label: 'কাস্টমার রিভিউ', icon: Star },
  { id: 'why-us', label: 'কেন আমাদের বেছে নেবেন', icon: Award },
  { id: 'gallery', label: 'স্টাইল ও গ্যালারি', icon: Images },
];

export function SidebarDrawer({ open, salon, onClose, onOpenBooking }) {
  if (!open) return null;

  const handleNavigate = (sectionId) => {
    onClose();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div onClick={onClose} aria-hidden="true" className="fixed inset-0 bg-black/55" />

      <aside
        aria-label="সেকশন নেভিগেশন সাইডবার"
        className="relative z-10 flex h-full w-56 max-w-[68vw] flex-col border-r border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center justify-between gap-2 border-b border-line bg-bg px-3.5 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-ink">{salon?.name || 'সেলুন স্টুডিও'}</p>
            <div className="mt-1">
              <StatusPill status={salon?.status || 'open'} />
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="সাইডবার বন্ধ করুন"
            className="rounded-lg p-1.5 text-muted hover:bg-card cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto p-2.5">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleNavigate(id)}
              className="flex min-h-[42px] w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs font-medium text-ink transition-colors hover:bg-card hover:text-accent cursor-pointer sm:text-sm"
            >
              <Icon className="h-4 w-4 shrink-0 text-accent" />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </nav>

        <div className="space-y-2 border-t border-line bg-bg p-3">
          <AppButton
            fullWidth
            disabled={salon?.status === 'closed'}
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
          >
            {salon?.status === 'closed' ? 'বুকিং বন্ধ' : 'সিরিয়াল নিন'}
          </AppButton>
          {salon?.phone && (
            <a
              href={`tel:${salon.phone}`}
              className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-line bg-surface text-xs font-semibold text-ink hover:bg-card"
            >
              <Phone className="h-3.5 w-3.5 text-accent" />
              {salon.phone}
            </a>
          )}
        </div>
      </aside>
    </div>
  );
}
