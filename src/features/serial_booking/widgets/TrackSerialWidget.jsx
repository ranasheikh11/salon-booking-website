import { useEffect, useState } from 'react';
import { Phone, Search, X } from 'lucide-react';
import { formatPrice } from '../../../core/utils/formatters.js';
import { validateBdPhone } from '../../../core/utils/validators.js';
import { AppButton } from '../../../core/widgets/AppButton.jsx';
import { AppCard } from '../../../core/widgets/AppCard.jsx';
import { AppTextField } from '../../../core/widgets/AppTextField.jsx';
import { StatusPill } from '../../../core/widgets/StatusPill.jsx';

export function TrackSerialWidget({ loading, error, result, onTrack, onClearError }) {
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState('');

  useEffect(() => {
    if (!phoneError) return undefined;
    const t = setTimeout(() => setPhoneError(''), 5000);
    return () => clearTimeout(t);
  }, [phoneError]);

  useEffect(() => {
    if (!error) return undefined;
    const t = setTimeout(() => onClearError?.(), 5000);
    return () => clearTimeout(t);
  }, [error, onClearError]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validateBdPhone(phone);
    if (err) return setPhoneError(err);
    setPhoneError('');
    onClearError?.();
    onTrack(phone.trim());
  };

  return (
    <AppCard id="track-serial">
      <div className="mb-3 flex items-center gap-2">
        <Search className="h-4 w-4 text-accent" />
        <h2 className="text-base font-bold text-ink">আপনার সিরিয়াল দেখুন</h2>
      </div>
      <p className="mb-3 text-xs text-muted">
        আজকের সিরিয়ালের অবস্থা জানতে আপনার ১১ ডিজিটের মোবাইল নম্বর দিন।
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row sm:items-start">
        <AppTextField
          id="track-phone"
          type="tel"
          inputMode="numeric"
          placeholder="01712345678"
          prefixIcon={Phone}
          value={phone}
          error={phoneError}
          onChange={(e) => {
            setPhone(e.target.value);
            if (phoneError) setPhoneError('');
            if (error) onClearError?.();
          }}
        />
        <AppButton type="submit" size="sm" loading={loading} className="sm:shrink-0 sm:min-h-[42px] sm:px-4">
          দেখুন
        </AppButton>
      </form>

      {error ? (
        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-rose-700/50 bg-rose-950/60 px-3.5 py-2.5 text-xs font-medium text-rose-300">
          <span>{error}</span>
          <button type="button" onClick={() => onClearError?.()} aria-label="এরর বন্ধ করুন" className="rounded p-0.5 hover:bg-white/10 cursor-pointer">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}

      {result?.serial ? (
        <div className="mt-4 rounded-xl border border-line bg-surface p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="tabular-nums text-lg font-bold text-accent">
              সিরিয়াল #{result.serial.serialNumber}
            </span>
            <StatusPill status={result.serial.status} />
          </div>
          <p className="mt-1 text-xs text-muted">
            {result.serial.customerName}
            {(result.serial.guestCount || 1) > 1 ? ` (${result.serial.guestCount} জন)` : ''} &bull; মোট বিল{' '}
            <span className="tabular-nums font-semibold text-ink">{formatPrice(result.serial.totalAmount)}</span>
          </p>
          {result.serial.status === 'waiting' && (
            <p className="mt-1.5 text-xs font-semibold text-accent">
              আপনার আগে আরও <span className="tabular-nums">{result.peopleAhead}</span> জন আছেন
            </p>
          )}
          {result.serial.assignedSeat?.label && (
            <p className="mt-1 text-xs text-muted">
              নির্ধারিত: {result.serial.assignedSeat.label}
              {result.serial.assignedBarber?.name ? ` (${result.serial.assignedBarber.name})` : ''}
            </p>
          )}
        </div>
      ) : null}
    </AppCard>
  );
}
