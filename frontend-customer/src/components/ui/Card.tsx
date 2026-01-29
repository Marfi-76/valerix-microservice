import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    glass?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, glass = false, children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    'rounded-xl p-6 transition-all duration-300',
                    glass
                        ? 'bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/15'
                        : 'bg-gray-800 border border-gray-700 shadow-md hover:border-gray-600',
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);

Card.displayName = 'Card';

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
    className,
    children,
    ...props
}) => (
    <div className={cn('mb-4', className)} {...props}>
        {children}
    </div>
);

CardHeader.displayName = 'CardHeader';

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
    className,
    children,
    ...props
}) => (
    <h3 className={cn('text-xl font-semibold text-white', className)} {...props}>
        {children}
    </h3>
);

CardTitle.displayName = 'CardTitle';

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
    className,
    children,
    ...props
}) => (
    <p className={cn('text-sm text-gray-400', className)} {...props}>
        {children}
    </p>
);

CardDescription.displayName = 'CardDescription';

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
    className,
    children,
    ...props
}) => (
    <div className={cn('text-gray-300', className)} {...props}>
        {children}
    </div>
);

CardContent.displayName = 'CardContent';

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
    className,
    children,
    ...props
}) => (
    <div className={cn('mt-4 flex items-center gap-2', className)} {...props}>
        {children}
    </div>
);

CardFooter.displayName = 'CardFooter';
