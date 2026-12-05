import { CalendarClock, Check, MapPin, Phone } from 'lucide-react';
import { formatDayBn } from '../../../core/utils/formatters.js';
import { AppCard } from '../../../core/widgets/AppCard.jsx';
import { AppEmptyState } from '../../../core/widgets/AppEmptyState.jsx';

export function ScheduleFacilitiesSection({ salon }) {
  const schedule = salon?.schedule || [];
  const facilities = salon?.facilities || [];

  return (
    <section id="schedule" className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="grid gap-5 md:grid-cols-2">
        <AppCard>
          <div className="mb-3 flex items-center gap-2">
            <CalendarClock className="h-4 w-4 text-accent" />
            <h2 className="text-base font-bold text-ink">সাপ্তাহিক সময়সূচি</h2>
          </div>

          {schedule.length === 0 ? (
            <AppEmptyState
              icon={CalendarClock}
              title="সময়সূচি সেট করা হয়নি"
              description="খোলা ও বন্ধের সময় অ্যাডমিন থেকে যোগ করলে এখানে দেখা যাবে।"
            />
          ) : (
            <div className="divide-y divide-line">
              {schedule.map((item) => (
                <div key={item.day} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="font-medium text-ink">{formatDayBn(item.day)}</span>
                  {item.isOpen ? (
                    <span className="tabular-nums text-xs font-medium text-muted">
                      {item.openTime} – {item.closeTime}
                    </span>
                  ) : (
                    <span className="rounded-full border border-rose-700/50 bg-rose-950/60 px-2.5 py-0.5 text-xs font-semibold text-rose-300">
                      সাপ্তাহিক বন্ধ
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </AppCard>

        <div className="flex flex-col gap-5">
          <AppCard>
            <h2 className="mb-3 text-base font-bold text-ink">সেলুনের সুবিধাসমূহ</h2>
            {facilities.length === 0 ? (
              <p className="text-sm text-muted">সাধারণ গ্রুমিং সুবিধা পাওয়া যাবে।</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {facilities.map((facility) => (
                  <span
                    key={facility}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink"
                  >
                    <Check className="h-3.5 w-3.5 text-accent" />
                    {facility}
                  </span>
                ))}
              </div>
            )}
          </AppCard>

          <AppCard>
            <h2 className="mb-2 text-base font-bold text-ink">ঠিকানা ও যোগাযোগ</h2>
            <p className="text-sm text-muted">{salon?.address || 'ঠিকানা যোগ করা হয়নি'}</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {salon?.phone && (
                <a
                  href={`tel:${salon.phone}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink hover:bg-bg"
                >
                  <Phone className="h-3.5 w-3.5 text-accent" />
                  কল করুন: {salon.phone}
                </a>
              )}
              {salon?.mapUrl && (
                <a
                  href={salon.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-accent px-3.5 py-2 text-xs font-semibold text-accent-ink hover:bg-accent-hover"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  গুগল ম্যাপে দেখুন
                </a>
              )}
            </div>
          </AppCard>
        </div>
      </div>
    </section>
  );
}
