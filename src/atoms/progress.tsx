import * as React from 'react';
import { cn } from '../lib/utils';

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  indicatorClassName?: string;
}

export function getProgressRange(value = 0, max = 100) {
  const maximum = Number.isFinite(max) && max > 0 ? max : 100;
  const current = Number.isFinite(value) ? Math.min(maximum, Math.max(0, value)) : 0;
  return { current, maximum, percentage: (current / maximum) * 100 };
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, max, indicatorClassName, ...props }, ref) => {
    const { current, maximum, percentage } = getProgressRange(value, max);

    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={maximum}
        aria-valuenow={current}
        className={cn(
          'relative h-4 w-full overflow-hidden rounded-full bg-secondary',
          className
        )}
        {...props}
      >
        <div
          className={cn(
            'h-full w-full flex-1 bg-primary transition-all duration-300 ease-in-out',
            indicatorClassName
          )}
          style={{ transform: `translateX(-${100 - percentage}%)` }}
        />
      </div>
    );
  }
);

Progress.displayName = 'Progress';

export { Progress };

