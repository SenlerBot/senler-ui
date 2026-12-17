import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

const linkVariants = cva(
  'flex cursor-pointer items-center gap-1.5 leading-normal text-primary text-sm transition-colors',
  {
    variants: {
      hover: {
        text: 'hover:text-accent-foreground',
        block: 'hover:bg-accent hover:text-accent-foreground rounded-md',
        none: '',
      },
      underline: {
        true: 'underline',
      },
      color: {
        main: 'text-primary [&_svg]:text-primary',
        none: 'text-inherit',
      },
      disabled: {
        true: 'cursor-default text-muted-foreground opacity-70 [&_svg]:text-muted-foreground',
      },
    },
    defaultVariants: {
      color: 'main',
      hover: 'text',
    },
  }
);

export interface LinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'color'>,
    VariantProps<typeof linkVariants> {}

const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, hover, disabled, underline, color, href, role, tabIndex, ...props }, ref) => {
    return (
      <a
        {...props}
        ref={ref}
        href={disabled ? undefined : href}
        role={disabled ? 'link' : role}
        aria-disabled={disabled || props['aria-disabled']}
        tabIndex={disabled ? -1 : tabIndex}
        onClickCapture={disabled ? blockActivation : props.onClickCapture}
        onAuxClickCapture={disabled ? blockActivation : props.onAuxClickCapture}
        className={cn(linkVariants({ hover: disabled ? 'none' : hover, disabled, underline, color }), className)}
      />
    );
  }
);

Link.displayName = 'Link';

function blockActivation(event: React.MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  event.stopPropagation();
}

export {
  Link,
  linkVariants,
};
