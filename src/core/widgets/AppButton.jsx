import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary: 'bg-accent text-accent-ink hover:bg-accent-hover border border-accent shadow-sm shadow-accent/15',
  secondary: 'bg-card text-ink hover:bg-surface border border-line',
  outline: 'bg-transparent text-ink border border-line hover:border-accent/60 hover:bg-card',
  danger: 'bg-rose-800 text-ink hover:bg-rose-700 border border-rose-700',
};

const SIZES = {
  sm: 'min-h-[34px] rounded-lg px-3 py-1.5 text-xs',
  md: 'min-h-[38px] sm:min-h-[42px] rounded-xl px-3.5 py-2 text-xs sm:text-sm',
};

export function AppButton({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  type = 'button',
  ...props
}) {
  const isDisabled = disabled || loading;
  const variantClasses = VARIANTS[variant] || VARIANTS.primary;
  const sizeClasses = SIZES[size] || SIZES.md;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={`inline-flex items-center justify-center gap-1.5 font-semibold transition-all active:scale-[0.98] cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${sizeClasses} ${variantClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
