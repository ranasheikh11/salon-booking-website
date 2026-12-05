import { useState } from 'react';
import { Phone, Star, User, X } from 'lucide-react';
import { validateBdPhone } from '../../../core/utils/validators.js';
import { AppButton } from '../../../core/widgets/AppButton.jsx';
import { AppTextField } from '../../../core/widgets/AppTextField.jsx';

export function ReviewModal({
  open, barbers = [], services = [], loading, apiError, apiFieldErrors = {}, onClose, onSubmit,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [rating, setRating] = useState(5);
  const [barber, setBarber] = useState('');
  const [serviceName, setServiceName] = useState('');
  const [comment, setComment] = useState('');
  const [localErrors, setLocalErrors] = useState({});

  if (!open) return null;
  const errors = { ...apiFieldErrors, ...localErrors };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErr = {};
    if (customerName.trim().length < 2) nextErr.customerName = 'নাম কমপক্ষে ২ অক্ষরের লিখুন';
    if (customerPhone.trim()) {
      const pErr = validateBdPhone(customerPhone);
      if (pErr) nextErr.customerPhone = pErr;
    }
    if (comment.trim().length < 5) nextErr.comment = 'রিভিউ কমপক্ষে ৫ অক্ষরের লিখুন';
    if (Object.keys(nextErr).length > 0) return setLocalErrors(nextErr);

    setLocalErrors({});
    const ok = await onSubmit({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      rating,
      barber: barber || null,
      serviceName: serviceName || '',
      comment: comment.trim(),
    });
    if (ok) {
      setCustomerName('');
      setCustomerPhone('');
      setComment('');
      setRating(5);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 sm:items-center sm:p-4">
      <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-line bg-card p-5 sm:rounded-2xl sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
          <div>
            <h2 className="text-lg font-bold text-ink">আপনার অভিজ্ঞতা লিখুন</h2>
            <p className="text-xs text-muted">আপনার মতামত আমাদের সেবা আরও ভালো করতে সাহায্য করবে</p>
          </div>
          <button type="button" onClick={onClose} aria-label="বন্ধ করুন" className="rounded-xl p-2 text-muted hover:bg-surface cursor-pointer">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {apiError && <p className="rounded-xl border border-rose-700/50 bg-rose-950/60 px-3 py-2 text-xs font-medium text-rose-300">{apiError}</p>}

          <div>
            <p className="mb-1.5 text-sm font-medium text-ink">রেটিং দিন</p>
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4, 5].map((num) => (
                <button key={num} type="button" onClick={() => setRating(num)} className="rounded-lg p-1 cursor-pointer">
                  <Star className={`h-7 w-7 ${num <= rating ? 'fill-accent text-accent' : 'text-line'}`} />
                </button>
              ))}
              <span className="tabular-nums ml-2 text-xs font-semibold text-muted">{rating} / 5</span>
            </div>
          </div>

          <AppTextField id="rev-name" label="আপনার নাম" placeholder="যেমন: নাহিদ হাসান" prefixIcon={User} value={customerName} error={errors.customerName} onChange={(e) => setCustomerName(e.target.value)} />
          <AppTextField id="rev-phone" label="মোবাইল নম্বর (ঐচ্ছিক)" type="tel" inputMode="numeric" placeholder="01712345678" prefixIcon={Phone} value={customerPhone} error={errors.customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} />

          <div className="grid grid-cols-2 gap-2.5">
            <select value={barber} onChange={(e) => setBarber(e.target.value)} className="min-h-[42px] rounded-xl border border-line bg-surface px-2.5 text-xs text-ink">
              <option value="">স্টাইলিস্ট (ঐচ্ছিক)</option>
              {barbers.map((b) => <option key={b._id} value={b._id}>{b.name}</option>)}
            </select>
            <select value={serviceName} onChange={(e) => setServiceName(e.target.value)} className="min-h-[42px] rounded-xl border border-line bg-surface px-2.5 text-xs text-ink">
              <option value="">সার্ভিস (ঐচ্ছিক)</option>
              {services.map((s) => <option key={s._id} value={s.name}>{s.name}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="rev-comment" className="mb-1.5 block text-sm font-medium text-ink">মতামত</label>
            <textarea id="rev-comment" rows={3} placeholder="কাজ, ব্যবহার ও পরিবেশ কেমন লাগল লিখুন..." value={comment} onChange={(e) => setComment(e.target.value)} className={`w-full rounded-xl border bg-surface p-3 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 ${errors.comment ? 'border-rose-500/70 focus:ring-rose-500/20' : 'border-line focus:border-accent focus:ring-accent/20'}`} />
            {errors.comment && <p className="mt-1 text-xs font-medium text-rose-400">{errors.comment}</p>}
          </div>

          <AppButton type="submit" fullWidth loading={loading}>রিভিউ প্রকাশ করুন</AppButton>
        </form>
      </div>
    </div>
  );
}
