import { CheckCircle2, Scissors } from 'lucide-react';

export function WhyChooseUsSection({ salon }) {
  const info = salon?.whyChooseUs || {};
  const highlights = Array.isArray(info.highlights) ? info.highlights : [];
  const imageUrl = info.imageUrl || salon?.coverUrl || salon?.gallery?.[0]?.url || '';

  return (
    <section id="why-us" className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
      <div className="grid items-center gap-6 rounded-2xl border border-line bg-surface p-4 sm:rounded-3xl sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          {info.badge && (
            <span className="inline-block rounded-full border border-accent/35 bg-card px-2.5 py-0.5 text-[11px] font-semibold text-accent">
              {info.badge}
            </span>
          )}
          <h2 className="mt-2.5 text-xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
            {info.title || 'কেন আমাদের বেছে নেবেন'}
          </h2>
          {info.description && (
            <p className="mt-2.5 text-xs leading-relaxed text-muted sm:text-sm">
              {info.description}
            </p>
          )}

          {highlights.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs font-medium text-ink sm:text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-t-[80px] rounded-b-2xl border border-accent/30 bg-card sm:rounded-t-[110px] sm:rounded-b-3xl">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={info.title || salon?.name || 'সেলুন টিম'}
                loading="lazy"
                className="h-52 w-full object-cover sm:h-72"
              />
            ) : (
              <div className="flex h-52 items-center justify-center text-muted sm:h-72">
                <Scissors className="h-9 w-9 text-accent" />
              </div>
            )}
            {(info.quoteTitle || info.quoteHighlight) && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-4">
                <p className="text-sm font-bold leading-snug text-ink sm:text-lg">
                  {info.quoteTitle}
                  {info.quoteHighlight && (
                    <span className="block text-accent">{info.quoteHighlight}</span>
                  )}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
