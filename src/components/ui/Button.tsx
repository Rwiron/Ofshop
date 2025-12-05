import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  isLoading?: boolean;
}

const variants = {
  primary:
    'bg-afos-blue hover:bg-afos-dark-blue text-white shadow-lg shadow-blue-900/10',
  secondary:
    'bg-white border border-slate-200 hover:bg-slate-50 text-slate-600',
  success:
    'bg-afos-green hover:bg-emerald-600 text-white shadow-lg shadow-green-900/10',
  ghost: 'text-slate-400 hover:text-slate-600 hover:bg-slate-50',
  danger: 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-900/10',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  isLoading,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        font-bold rounded-2xl transition-all active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center justify-center gap-2
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}
