import { Scissors } from 'lucide-react';
import { StatusPill } from '../../../core/widgets/StatusPill.jsx';
import { FooterContactColumn } from './FooterContactColumn.jsx';

const FOOTER_LINKS = [
  { href: '#top', label: 'হোম ও লাইভ স্ট্যাটাস' },
  { href: '#services', label: 'সার্ভিস ও রেট লিস্ট' },
  { href: '#barbers', label: 'আমাদের অভিজ্ঞ স্টাইলিস্ট' },
  { href: '#queue', label: 'লাইভ সিরিয়াল বোর্ড' },
  { href: '#reviews', label: 'কাস্টমার রিভিউ' },
  { href: '#gallery', label: 'স্টাইল ও গ্যালারি' },
];

export function Footer({ salon }) {
  const footer = salon?.footer || {};

  return (
    <footer className="mt-12 border-t border-line bg-surface pb-24 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-6 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              {salon?.logoUrl ? (
                <img src={salon.logoUrl} alt={salon.name} className="h-9 w-9 rounded-xl border border-line object-cover" />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-ink">
                  <Scissors className="h-4 w-4" />
                </div>
              )}
              <span className="text-base font-bold text-ink">{salon?.name || 'সেলুন স্টুডিও'}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
              {footer.aboutText || salon?.tagline || 'আধুনিক গ্রুমিং স্টুডিও — লাইভ সিট দেখে সহজে সিরিয়াল নিন।'}
            </p>
            <div className="mt-4">
              <StatusPill status={salon?.status || 'open'} />
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold text-accent">দ্রুত নেভিগেশন</h3>
            <ul className="mt-3 space-y-2 text-xs text-muted sm:text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-ink">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <FooterContactColumn salon={salon} footer={footer} />
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-line pt-5 text-xs text-muted sm:flex-row sm:items-center">
          <p>{footer.copyrightText || `© ২০২৬ ${salon?.name || 'সেলুন স্টুডিও'} — সর্বস্বত্ব সংরক্ষিত`}</p>
          <p>{footer.developerNote || 'রিয়েল-টাইম লাইভ সিরিয়াল সিস্টেম'}</p>
        </div>
      </div>
    </footer>
  );
}
