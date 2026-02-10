import { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
    size?: 'sm' | 'md';
}

export default function Badge({
    className,
    variant = 'default',
    size = 'sm',
    children,
    ...props
}: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex items-center font-medium rounded-md transition-colors',
                {
                    // Variants
                    'bg-zinc-800 text-zinc-300 border border-zinc-700':
                        variant === 'default',
                    'bg-blue-900/30 text-blue-400 border border-blue-800':
                        variant === 'primary',
                    'bg-green-900/30 text-green-400 border border-green-800':
                        variant === 'success',
                    'bg-yellow-900/30 text-yellow-400 border border-yellow-800':
                        variant === 'warning',
                    'bg-red-900/30 text-red-400 border border-red-800':
                        variant === 'error',

                    // Sizes
                    'px-2 py-0.5 text-xs': size === 'sm',
                    'px-2.5 py-1 text-sm': size === 'md',
                },
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
}
