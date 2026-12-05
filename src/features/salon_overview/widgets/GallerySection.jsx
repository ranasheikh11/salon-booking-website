import { Image as ImageIcon } from 'lucide-react';
import { AppEmptyState } from '../../../core/widgets/AppEmptyState.jsx';

export function GallerySection({ gallery = [] }) {
  return (
    <section id="studio-gallery" className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
      <div className="mb-3">
        <h2 className="text-base font-bold text-ink sm:text-lg">সেলুন গ্যালারি</h2>
        <p className="text-[11px] text-muted sm:text-xs">আমাদের সেলুনের ভেতরের পরিবেশ ও আসল কাজ</p>
      </div>

      {gallery.length === 0 ? (
        <AppEmptyState
          icon={ImageIcon}
          title="এখনো কোনো ছবি যোগ করা হয়নি"
          description="অ্যাডমিন অ্যাপ থেকে গ্যালারির ছবি যোগ করলে এখানে দেখা যাবে।"
        />
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 sm:gap-3">
          {gallery.map((item, idx) => (
            <div
              key={item.publicId || item.url || idx}
              className="group relative overflow-hidden rounded-xl border border-line bg-card sm:rounded-2xl"
            >
              <img
                src={item.url}
                alt={item.caption || 'সেলুনের ছবি'}
                loading="lazy"
                className="h-32 w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-44"
              />
              {item.caption && (
                <div className="inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-2.5 py-1.5 absolute">
                  <p className="truncate text-[11px] font-medium text-ink">{item.caption}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
