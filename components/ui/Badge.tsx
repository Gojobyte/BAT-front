import { ReactNode, forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { X } from 'lucide-react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  size?: 'sm' | 'md' | 'lg';
  rounded?: 'sm' | 'md' | 'lg' | 'full';
  removable?: boolean;
  onRemove?: () => void;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  dot?: boolean;
  children?: ReactNode;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(({
  variant = 'default',
  size = 'md',
  rounded = 'full',
  removable = false,
  onRemove,
  leftIcon,
  rightIcon,
  dot = false,
  className,
  children,
  ...props
}, ref) => {
  const baseStyles = cn(
    'inline-flex items-center justify-center font-medium transition-all duration-200',
    'border select-none'
  );

  const variants = {
    default: 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-primary-200 dark:border-primary-800',
    secondary: 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700',
    success: 'bg-success-100 dark:bg-success-900/30 text-success-700 dark:text-success-300 border-success-200 dark:border-success-800',
    warning: 'bg-warning-100 dark:bg-warning-900/30 text-warning-700 dark:text-warning-300 border-warning-200 dark:border-warning-800',
    danger: 'bg-danger-100 dark:bg-danger-900/30 text-danger-700 dark:text-danger-300 border-danger-200 dark:border-danger-800',
    info: 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-primary-200 dark:border-primary-800',
    neutral: 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700',
  };

  const sizes = {
    sm: cn(
      'px-2 py-0.5 text-xs gap-1',
      dot ? 'w-2 h-2 p-0' : ''
    ),
    md: cn(
      'px-2.5 py-1 text-xs gap-1.5',
      dot ? 'w-2.5 h-2.5 p-0' : ''
    ),
    lg: cn(
      'px-3 py-1.5 text-sm gap-2',
      dot ? 'w-3 h-3 p-0' : ''
    ),
  };

  const roundedStyles = {
    sm: 'rounded',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };

  const iconSize = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };

  if (dot) {
    return (
      <span
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          roundedStyles[rounded],
          className
        )}
        {...props}
      />
    );
  }

  return (
    <span
      ref={ref}
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        roundedStyles[rounded],
        className
      )}
      {...props}
    >
      {leftIcon && (
        <span className={cn('inline-flex items-center justify-center', iconSize[size])}>
          {leftIcon}
        </span>
      )}
      
      {children && <span className="inline-flex items-center truncate">{children}</span>}
      
      {rightIcon && !removable && (
        <span className={iconSize[size]}>
          {rightIcon}
        </span>
      )}
      
      {removable && onRemove && (
        <button
          onClick={onRemove}
          className={cn(
            'ml-1 -mr-0.5 hover:bg-black/10 dark:hover:bg-white/10 rounded-full p-0.5 transition-colors',
            iconSize[size]
          )}
          type="button"
        >
          <X className="w-full h-full" />
        </button>
      )}
    </span>
  );
});

Badge.displayName = 'Badge';