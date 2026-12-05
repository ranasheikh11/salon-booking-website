import { useCallback, useState } from 'react';
import { Phone, User, X } from 'lucide-react';
import { formatPrice } from '../../../core/utils/formatters.js';
import { validateBookingForm } from '../../../core/utils/validators.js';
import { AppButton } from '../../../core/widgets/AppButton.jsx';
import { AppTextField } from '../../../core/widgets/AppTextField.jsx';
import { isTurnstileEnabled, TurnstileWidget } from '../../../core/widgets/TurnstileWidget.jsx';
import { GuestCountPicker } from './GuestCountPicker.jsx';
import { SerialTicketView } from './SerialTicketView.jsx';

export function BookingModal({
  open, services = [], barbers = [], selectedServiceIds = [], preferredBarberId = '',
  loading, apiError, apiFieldErrors = {}, bookedSerial,
  onClose, onToggleService, onChangeBarber, onSubmitBooking, onTrackBooked,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [notes, setNotes] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [localErrors, setLocalErrors] = useState({});
  const handleVerify = useCallback((token) => { setTurnstileToken(token); setLocalErrors((p) => ({ ...p, turnstile: '' })); }, []);
  const handleExpire = useCallback(() => setTurnstileToken(''), []);

  if (!open) return null;

  const errors = { ...apiFieldErrors, ...localErrors };
  const perPersonTotal = services.filter((s) => selectedServiceIds.includes(s._id)).reduce((sum, s) => sum + s.price, 0);
  const totalAmount = perPersonTotal * guestCount;
  const availableBarbers = barbers.filter((b) => b.dutyStatus !== 'off_today');

  const handleSubmit = (e) => {
    e.preventDefault();
    const check = validateBookingForm({ customerName, customerPhone, serviceIds: selectedServiceIds });
    if (!check.isValid) return setLocalErrors(check.fieldErrors);
    if (isTurnstileEnabled() && !turnstileToken) return setLocalErrors({ turnstile: 'অনুগ্রহ করে নিরাপত্তা যাচাই সম্পন্ন করুন' });
    setLocalErrors({});
    onSubmitBooking({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      guestCount,
      serviceIds: selectedServiceIds,
      preferredBarber: preferredBarberId || null,
      notes: notes.trim(),
      turnstileToken,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 sm:items-center sm:p-4">
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-line bg-card p-5 sm:rounded-2xl sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
          <div>
            <h2 className="text-lg font-bold text-ink">{bookedSerial ? 'সিরিয়াল কনফার্ম হয়েছে' : 'সিরিয়াল বুক করুন'}</h2>
            <p className="text-xs text-muted">কোনো অগ্রিম পেমেন্ট লাগবে না</p>
          </div>
          <button type="button" onClick={onClose} aria-label="ডায়ালগ বন্ধ করুন" className="rounded-xl p-2 text-muted hover:bg-surface cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        {bookedSerial ? (
          <SerialTicketView serial={bookedSerial} onDone={onClose} onTrackNow={onTrackBooked} />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {apiError && <p className="rounded-xl border border-rose-700/50 bg-rose-950/60 px-3.5 py-2.5 text-xs font-medium text-rose-300">{apiError}</p>}
            <AppTextField id="book-name" label="আপনার নাম" placeholder="যেমন: রহিম উদ্দিন" prefixIcon={User} value={customerName} error={errors.customerName} onChange={(e) => { setCustomerName(e.target.value); setLocalErrors((p) => ({ ...p, customerName: '' })); }} />
            <AppTextField id="book-phone" label="মোবাইল নম্বর (১১ ডিজিট)" type="tel" inputMode="numeric" placeholder="01712345678" prefixIcon={Phone} value={customerPhone} error={errors.customerPhone} onChange={(e) => { setCustomerPhone(e.target.value); setLocalErrors((p) => ({ ...p, customerPhone: '' })); }} />
            <GuestCountPicker value={guestCount} onChange={setGuestCount} />

            <div>
              <p className="mb-1.5 text-sm font-medium text-ink">সার্ভিস বেছে নিন</p>
              <div className="max-h-36 space-y-1.5 overflow-y-auto rounded-xl border border-line bg-surface p-2">
                {services.length === 0 ? (
                  <p className="p-2 text-xs text-muted">এখনো কোনো সার্ভিস পাওয়া যাচ্ছে না।</p>
                ) : (
                  services.map((s) => {
                    const checked = selectedServiceIds.includes(s._id);
                    return (
                      <label key={s._id} className={`flex cursor-pointer items-center justify-between rounded-lg px-2.5 py-2 text-xs ${checked ? 'bg-accent/15 font-semibold text-accent' : 'text-ink hover:bg-card'}`}>
                        <span className="flex items-center gap-2">
                          <input type="checkbox" checked={checked} onChange={() => { onToggleService(s._id); setLocalErrors((p) => ({ ...p, serviceIds: '' })); }} className="accent-[#C89B5C]" />
                          {s.name}
                        </span>
                        <span className="tabular-nums font-semibold">{formatPrice(s.price)}</span>
                      </label>
                    );
                  })
                )}
              </div>
              {errors.serviceIds && <p className="mt-1 text-xs font-medium text-rose-400">{errors.serviceIds}</p>}
            </div>

            <div>
              <label htmlFor="book-barber" className="mb-1.5 block text-sm font-medium text-ink">পছন্দের স্টাইলিস্ট (ঐচ্ছিক)</label>
              <select id="book-barber" value={preferredBarberId} onChange={(e) => onChangeBarber(e.target.value)} className="min-h-[44px] w-full rounded-xl border border-line bg-surface px-3 text-sm text-ink">
                <option value="">যেকোনো ফ্রি স্টাইলিস্ট</option>
                {availableBarbers.map((b) => <option key={b._id} value={b._id}>{b.name} ({b.specialty})</option>)}
              </select>
            </div>

            <AppTextField id="book-notes" label="সংক্ষিপ্ত নোট (ঐচ্ছিক)" placeholder="যেমন: ১ জন বড় ও ১ জন বাচ্চা" value={notes} onChange={(e) => setNotes(e.target.value)} />

            <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm">
              <span className="text-muted">মোট বিল {guestCount > 1 ? `(${guestCount} জন)` : ''}</span>
              <span className="tabular-nums text-base font-bold text-accent">{formatPrice(totalAmount)}</span>
            </div>

            <TurnstileWidget onVerify={handleVerify} onExpire={handleExpire} />
            {errors.turnstile && <p className="text-center text-xs font-medium text-rose-400">{errors.turnstile}</p>}

            <AppButton type="submit" fullWidth loading={loading}>সিরিয়াল কনফার্ম করুন</AppButton>
          </form>
        )}
      </div>
    </div>
  );
}
