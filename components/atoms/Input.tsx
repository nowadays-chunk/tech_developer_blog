import { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    variant?: 'default' | 'search';
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, variant = 'default', type = 'text', ...props }, ref) => {
        return (
            <input
                type={type}
                ref={ref}
                className={cn(
                    'w-full px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-lg',
                    'text-zinc-100 placeholder:text-zinc-500',
                    'focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent',
                    'transition-all duration-200',
                    'disabled:opacity-50 disabled:cursor-not-allowed',
                    {
                        'pl-10': variant === 'search',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);

Input.displayName = 'Input';

export default Input;
