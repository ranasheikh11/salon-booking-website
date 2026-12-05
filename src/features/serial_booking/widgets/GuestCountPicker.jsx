const GUEST_OPTIONS = [1, 2, 3, 4, 5];

export function GuestCountPicker({ value = 1, onChange }) {
  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-ink">কতজন সেবা নেবেন? (সঙ্গী বা বাচ্চাসহ)</p>
      <div className="grid grid-cols-5 gap-2">
        {GUEST_OPTIONS.map((num) => {
          const active = value === num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onChange(num)}
              className={`min-h-[40px] rounded-xl border text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                active
                  ? 'border-accent bg-accent text-accent-ink'
                  : 'border-line bg-surface text-ink hover:border-accent/60'
              }`}
            >
              {num} জন
            </button>
          );
        })}
      </div>
    </div>
  );
}
