import { Users } from 'lucide-react';
import { AppEmptyState } from '../../../core/widgets/AppEmptyState.jsx';
import { BarberCard } from './BarberCard.jsx';

export function BarbersSection({ barbers = [], onSelectBarber }) {
  return (
    <section id="barbers" className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
      <div className="mb-3.5">
        <h2 className="text-base font-bold text-ink sm:text-lg">আমাদের অভিজ্ঞ স্টাইলিস্ট</h2>
        <p className="text-[11px] text-muted sm:text-xs">পছন্দের স্টাইলিস্ট বেছে নিন অথবা বুকিংয়ের সময় যেকোনো স্টাইলিস্ট রাখুন</p>
      </div>

      {barbers.length === 0 ? (
        <AppEmptyState
          icon={Users}
          title="এখনো কোনো স্টাইলিস্টের তথ্য নেই"
          description="স্টাইলিস্টের নাম ও ডিউটি স্ট্যাটাস অ্যাডমিন থেকে যোগ করলে এখানে দেখাবে।"
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {barbers.map((barber) => (
            <BarberCard key={barber._id} barber={barber} onSelectBarber={onSelectBarber} />
          ))}
        </div>
      )}
    </section>
  );
}
