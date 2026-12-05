export function AppTextField({
  id,
  label,
  error = '',
  helperText = '',
  prefixIcon: PrefixIcon,
  className = '',
  ...props
}) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
          {label}
        </label>
      )}
      <div className="relative">
        {PrefixIcon && (
          <PrefixIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        )}
        <input
          id={id}
          className={`min-h-[46px] w-full rounded-xl border bg-surface py-2.5 pr-3.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 ${
            PrefixIcon ? 'pl-10' : 'pl-3.5'
          } ${
            error
              ? 'border-rose-500/70 focus:border-rose-400 focus:ring-rose-500/20'
              : 'border-line focus:border-accent focus:ring-accent/20'
          }`}
          {...props}
        />
      </div>
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-rose-400">{error}</p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-muted">{helperText}</p>
      ) : null}
    </div>
  );
}
