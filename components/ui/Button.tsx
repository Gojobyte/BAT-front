import { ButtonHTMLAttributes, ReactNode, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger' | 'success';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  loading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  disabled,
  children,
  ...props
}, ref) => {
  const baseStyles = cn(
    'btn-base press-effect',
    'inline-flex items-center justify-center gap-2',
    'font-medium tracking-tight transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none',
    fullWidth && 'w-full'
  );

  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    outline: cn(
      'btn-base border-2 bg-transparent',
      'border-primary-300 dark:border-primary-700',
      'text-primary-700 dark:text-primary-300',
      'hover:bg-primary-50 dark:hover:bg-primary-950',
      'active:bg-primary-100 dark:active:bg-primary-900',
      'focus-visible:ring-primary-500'
    ),
    danger: 'btn-danger',
    success: cn(
      'btn-base bg-success-600 hover:bg-success-700 active:bg-success-800',
      'text-white shadow-sm hover:shadow-md',
      'focus-visible:ring-success-500'
    ),
  };

  const sizes = {
    xs: 'btn-sm px-2.5 py-1.5 text-xs',
    sm: 'btn-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'btn-lg',
    xl: 'px-8 py-4 text-lg font-semibold',
  };

  const iconSizes = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
    xl: 'w-6 h-6',
  };

  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className={cn('animate-spin', iconSizes[size])} />
          <span>Chargement...</span>
        </>
      ) : (
        <>
          {leftIcon && <span className={cn('inline-flex items-center', iconSizes[size])}>{leftIcon}</span>}
          <span className="inline-flex items-center">{children}</span>
          {rightIcon && <span className={cn('inline-flex items-center', iconSizes[size])}>{rightIcon}</span>}
        </>
      )}
    </button>
  );
});

Button.displayName = 'Button';