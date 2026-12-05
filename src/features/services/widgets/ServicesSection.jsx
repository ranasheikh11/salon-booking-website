import { useState } from 'react';
import { Scissors } from 'lucide-react';
import { AppButton } from '../../../core/widgets/AppButton.jsx';
import { AppEmptyState } from '../../../core/widgets/AppEmptyState.jsx';
import { ServiceCard } from './ServiceCard.jsx';

export function ServicesSection({
  services = [],
  selectedServiceIds = [],
  onToggleService,
  onOpenBooking,
}) {
  const [activeCategory, setActiveCategory] = useState('সব');
  const categories = ['সব', ...new Set(services.map((s) => s.category).filter(Boolean))];
  const filtered =
    activeCategory === 'সব' ? services : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
      <div className="mb-3.5 flex flex-wrap items-end justify-between gap-2.5">
        <div>
          <h2 className="text-base font-bold text-ink sm:text-lg">সার্ভিস ও রেট লিস্ট</h2>
          <p className="text-[11px] text-muted sm:text-xs">পছন্দের সার্ভিসে ট্যাপ করে সিরিয়ালের জন্য সিলেক্ট করুন</p>
        </div>

        {selectedServiceIds.length > 0 && (
          <AppButton size="sm" onClick={onOpenBooking}>
            সিলেক্ট করা {selectedServiceIds.length}টি বুক করুন
          </AppButton>
        )}
      </div>

      {services.length > 0 && categories.length > 2 && (
        <div className="mb-3.5 flex gap-1.5 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`min-h-[32px] shrink-0 rounded-full border px-3 text-[11px] font-semibold transition-colors cursor-pointer sm:text-xs ${
                activeCategory === cat
                  ? 'border-accent bg-accent text-accent-ink'
                  : 'border-line bg-surface text-muted hover:text-ink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <AppEmptyState
          icon={Scissors}
          title="এখনো কোনো সার্ভিস যোগ করা হয়নি"
          description="সেলুনের সার্ভিস ও রেট লিস্ট অ্যাডমিন থেকে যোগ করলে এখানে দেখাবে।"
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <ServiceCard
              key={service._id}
              service={service}
              selected={selectedServiceIds.includes(service._id)}
              onToggle={onToggleService}
            />
          ))}
        </div>
      )}
    </section>
  );
}
