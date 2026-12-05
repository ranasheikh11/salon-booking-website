import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';

function buildWhatsAppUrl(phone = '') {
  const digits = phone.replace(/\D/g, '');
  const normalized = digits.startsWith('88') ? digits : `88${digits}`;
  return `https://wa.me/${normalized}`;
}

export function FooterContactColumn({ salon, footer = {} }) {
  const socials = [
    { label: 'Facebook', url: footer.facebookUrl },
    { label: 'Instagram', url: footer.instagramUrl },
    { label: 'TikTok', url: footer.tiktokUrl },
  ].filter((item) => Boolean(item.url));

  return (
    <div className="lg:col-span-5">
      <h3 className="text-sm font-bold text-accent">যোগাযোগ ও সময়সূচি</h3>
      <ul className="mt-3 space-y-2.5 text-xs text-muted sm:text-sm">
        {salon?.address && (
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>
              {salon.address}
              {salon.mapUrl && (
                <a href={salon.mapUrl} target="_blank" rel="noreferrer" className="ml-2 inline-flex items-center gap-1 text-accent hover:underline">
                  ম্যাপ <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </span>
          </li>
        )}
        {footer.openingSummary && (
          <li className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>{footer.openingSummary}</span>
          </li>
        )}
        <li className="flex flex-wrap gap-2.5 pt-1">
          {salon?.phone && (
            <a href={`tel:${salon.phone}`} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-2.5 py-1.5 text-xs font-medium text-ink hover:border-accent">
              <Phone className="h-3.5 w-3.5 text-accent" /> {salon.phone}
            </a>
          )}
          {footer.whatsapp && (
            <a href={buildWhatsAppUrl(footer.whatsapp)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-2.5 py-1.5 text-xs font-medium text-ink hover:border-accent">
              <MessageCircle className="h-3.5 w-3.5 text-accent" /> WhatsApp
            </a>
          )}
          {footer.email && (
            <a href={`mailto:${footer.email}`} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-card px-2.5 py-1.5 text-xs font-medium text-ink hover:border-accent">
              <Mail className="h-3.5 w-3.5 text-accent" /> {footer.email}
            </a>
          )}
        </li>
      </ul>

      {socials.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {socials.map((item) => (
            <a key={item.label} href={item.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full border border-accent/35 bg-card px-3 py-1 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-ink">
              {item.label} <ExternalLink className="h-3 w-3" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
