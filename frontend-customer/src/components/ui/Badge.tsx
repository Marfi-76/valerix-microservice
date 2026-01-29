import React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
    'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold transition-colors',
    {
        variants: {
            variant: {
                default: 'bg-gray-700 text-white',
                primary: 'bg-primary-500/20 text-primary-300 border border-primary-500/30',
                success: 'bg-success/20 text-green-300 border border-success/30',
                warning: 'bg-warning/20 text-yellow-300 border border-warning/30',
                error: 'bg-error/20 text-red-300 border border-error/30',
                info: 'bg-info/20 text-blue-300 border border-info/30',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    }
);

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> { }

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
    ({ className, variant, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(badgeVariants({ variant }), className)}
                {...props}
            />
        );
    }
);

Badge.displayName = 'Badge';
