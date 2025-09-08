import { InputHTMLAttributes, forwardRef, ReactNode, useState } from 'react';
import { cn } from '@/lib/utils';
import { Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  success?: string;
  helperText?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  variant?: 'default' | 'filled' | 'flushed';
  inputSize?: 'sm' | 'md' | 'lg';
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  label,
  error,
  success,
  helperText,
  leftIcon,
  rightIcon,
  variant = 'default',
  inputSize = 'md',
  type,
  className,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  const containerClasses = cn('relative group');

  const inputClasses = cn(
    'input-base',
    {
      // Variants
      'bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700': variant === 'filled',
      'border-0 border-b-2 rounded-none bg-transparent px-0 focus:ring-0': variant === 'flushed',
      
      // Tailles
      'py-2 text-sm': inputSize === 'sm',
      'py-2.5 text-sm': inputSize === 'md',
      'py-3.5 text-base': inputSize === 'lg',
      
      // États
      'input-error': error,
      'input-success': success,
      
      // Icônes
      'pl-10': leftIcon,
      'pr-10': rightIcon || isPassword || error || success,
    },
    className
  );

  const iconClasses = cn(
    'absolute top-1/2 -translate-y-1/2 text-neutral-400 transition-colors',
    'group-focus-within:text-primary-500',
    {
      'w-4 h-4': inputSize === 'sm',
      'w-5 h-5': inputSize === 'md' || inputSize === 'lg',
    }
  );

  return (
    <div className="space-y-2">
      {label && (
        <label className="label">
          {label}
          {props.required && <span className="text-danger-500 ml-1">*</span>}
        </label>
      )}
      
      <div className={containerClasses}>
        {leftIcon && (
          <div className={cn(iconClasses, 'left-3')}>
            {leftIcon}
          </div>
        )}
        
        <input
          ref={ref}
          type={inputType}
          className={inputClasses}
          {...props}
        />
        
        {/* Right side icons - only one at a time */}
        {error ? (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <AlertCircle className="w-4 h-4 text-danger-500" />
          </div>
        ) : success ? (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <CheckCircle className="w-4 h-4 text-success-500" />
          </div>
        ) : isPassword ? (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={cn(iconClasses, 'right-3 hover:text-neutral-600 dark:hover:text-neutral-300')}
          >
            {showPassword ? <EyeOff /> : <Eye />}
          </button>
        ) : rightIcon ? (
          <div className={cn(iconClasses, 'right-3')}>
            {rightIcon}
          </div>
        ) : null}
      </div>
      
      {error && (
        <p className="error-text flex items-center gap-1.5">
          <AlertCircle className="w-3 h-3" />
          {error}
        </p>
      )}
      
      {success && !error && (
        <p className="text-xs text-success-600 dark:text-success-400 flex items-center gap-1.5">
          <CheckCircle className="w-3 h-3" />
          {success}
        </p>
      )}
      
      {helperText && !error && !success && (
        <p className="helper-text">{helperText}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';