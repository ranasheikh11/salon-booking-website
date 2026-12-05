export function AppCard({ children, className = '', selected = false, onClick, ...props }) {
  const interactive = typeof onClick === 'function';
  const borderClass = selected
    ? 'border-accent ring-1 ring-accent/40 bg-card'
    : 'border-line bg-card';

  return (
    <div
      onClick={onClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick(e);
              }
            }
          : undefined
      }
      className={`rounded-2xl border p-4 sm:p-5 transition-colors ${borderClass} ${
        interactive ? 'cursor-pointer hover:border-accent/60' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
