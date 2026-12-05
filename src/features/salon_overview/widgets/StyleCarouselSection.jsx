import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { formatPrice } from '../../../core/utils/formatters.js';
import { AppButton } from '../../../core/widgets/AppButton.jsx';
import { AppEmptyState } from '../../../core/widgets/AppEmptyState.jsx';

const TABS = [
  { key: 'all', label: 'সব' },
  { key: 'gallery', label: 'গ্যালারি' },
  { key: 'service', label: 'সার্ভিস' },
  { key: 'barber', label: 'স্টাইলিস্ট' },
];

function buildSlides(salon, services, barbers) {
  const slides = [];
  (salon?.gallery || []).forEach((g, idx) => {
    slides.push({ id: `gal-${g.publicId || idx}`, url: g.url, title: g.caption || `স্টুডিও #${idx + 1}`, tag: 'গ্যালারি', kind: 'gallery' });
  });
  services.forEach((s) => {
    if (s.imageUrl) {
      slides.push({ id: `svc-${s._id}`, url: s.imageUrl, title: s.name, tag: formatPrice(s.price), kind: 'service', refId: s._id });
    }
  });
  barbers.forEach((b) => {
    if (b.photoUrl) {
      slides.push({ id: `brb-${b._id}`, url: b.photoUrl, title: b.name, tag: b.specialty, kind: 'barber', refId: b._id });
    }
  });
  return slides;
}

export function StyleCarouselSection({ salon, services = [], barbers = [], onOpenBooking, onSelectService }) {
  const trackRef = useRef(null);
  const [filter, setFilter] = useState('all');
  const [activeIdx, setActiveIdx] = useState(0);
  const allSlides = buildSlides(salon, services, barbers);
  const slides = filter === 'all' ? allSlides : allSlides.filter((s) => s.kind === filter);
  const showcase = salon?.styleShowcase || {};

  const scrollByCard = (dir) => trackRef.current?.scrollBy({ left: dir * 210, behavior: 'smooth' });
  const handleScroll = () => {
    if (trackRef.current) setActiveIdx(Math.round(trackRef.current.scrollLeft / 188));
  };

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface p-4 text-ink sm:rounded-3xl sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-bold tracking-tight text-accent sm:text-2xl">
              {showcase.title || 'স্টাইল ও গ্যালারি'}
            </h2>
            <p className="mt-0.5 text-[11px] text-muted sm:text-xs">
              {showcase.subtitle || 'প্রতিটি হেয়ার কাটেই থাকে নিখুঁত গল্প — আপনার পছন্দের লুক দেখে নিন'}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button type="button" onClick={() => scrollByCard(-1)} aria-label="আগের স্লাইড" className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-card text-ink hover:border-accent cursor-pointer sm:h-8 sm:w-8">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => scrollByCard(1)} aria-label="পরের স্লাইড" className="flex h-7 w-7 items-center justify-center rounded-full border border-line bg-card text-ink hover:border-accent cursor-pointer sm:h-8 sm:w-8">
              <ChevronRight className="h-4 w-4" />
            </button>
            <AppButton size="sm" onClick={onOpenBooking} className="ml-1 rounded-full">সিরিয়াল নিন</AppButton>
          </div>
        </div>

        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-0.5">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => { setFilter(t.key); setActiveIdx(0); }}
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                filter === t.key ? 'border-accent bg-accent text-accent-ink' : 'border-line bg-card text-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {slides.length === 0 ? (
          <div className="mt-4">
            <AppEmptyState icon={ImageIcon} title="এই ক্যাটাগরিতে কোনো ছবি নেই" description="সার্ভিস বা সেলুনের গ্যালারি ছবি যোগ হলে এখানে দেখাবে।" />
          </div>
        ) : (
          <>
            <div ref={trackRef} onScroll={handleScroll} className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {slides.map((item) => (
                <div
                  key={item.id}
                  onClick={() => (item.kind === 'service' ? onSelectService?.(item.refId) : onOpenBooking?.())}
                  className="group w-44 shrink-0 snap-start cursor-pointer rounded-2xl border border-line bg-card p-2 transition-colors hover:border-accent sm:w-56 sm:p-2.5"
                >
                  <div className="h-32 w-full overflow-hidden rounded-xl border border-accent/20 bg-surface sm:h-44">
                    <img src={item.url} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-1.5 px-0.5">
                    <p className="truncate text-[11px] font-bold text-ink sm:text-xs">{item.title}</p>
                    <span className="tabular-nums shrink-0 rounded-full border border-accent/30 bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent">{item.tag}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-2.5 flex justify-center gap-1.5">
              {slides.slice(0, 8).map((s, i) => (
                <span key={s.id} className={`h-1.5 rounded-full transition-all ${i === activeIdx % Math.min(slides.length, 8) ? 'w-4 bg-accent' : 'w-1.5 bg-line'}`} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
