import { cloneElement, isValidElement, type ComponentProps, type SyntheticEvent } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2Icon } from 'lucide-react';

import {
  AI_ACTION,
  AI_KIND,
  type AiDataAttributes,
  getAiLabelFallback,
} from '../lib/ai-auto-attributes';
import { literalKeys } from '../lib/literal-keys';
import { cn } from '../lib/utils';

export const buttonVariantClasses = {
  default: 'bg-primary text-primary-foreground hover:bg-primary/90',
  destructive:
    'bg-destructive text-destructive-foreground hover:bg-destructive-hover/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 dark:hover:bg-destructive-hover/90',
  outline:
    'border bg-background hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
  ghost: 'hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50',
  link: 'text-primary underline-offset-4 hover:underline',
} as const;

export const buttonVariantOptions = literalKeys(buttonVariantClasses);

export type ButtonVariant = (typeof buttonVariantOptions)[number];

export const buttonSizeClasses = {
  default: 'h-7 px-2 py-2 gap-1',
  sm: 'h-8 rounded-md gap-1 px-2',
  lg: 'h-10 rounded-md px-3',
  icon: 'size-7',
  icon_sm: 'size-6',
  none: 'p-0 h-auto',
} as const;

export const buttonSizeOptions = literalKeys(buttonSizeClasses);

export type ButtonSize = (typeof buttonSizeOptions)[number];

export const buttonTypeOptions = ['button', 'submit', 'reset'] as const;

export type ButtonType = (typeof buttonTypeOptions)[number];

export const buttonDefaults = {
  variant: 'default',
  size: 'default',
  type: 'button',
  asChild: false,
  loading: false,
  disabled: false,
} as const satisfies {
  variant: ButtonVariant;
  size: ButtonSize;
  type: ButtonType;
  asChild: boolean;
  loading: boolean;
  disabled: boolean;
};

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: buttonVariantClasses,
      size: buttonSizeClasses,
    },
    defaultVariants: {
      variant: buttonDefaults.variant,
      size: buttonDefaults.size,
    },
  }
);

export interface ButtonProps
  extends ComponentProps<'button'>,
    VariantProps<typeof buttonVariants>,
    AiDataAttributes {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: ButtonType;
  asChild?: boolean;
  loading?: boolean;
}

function preventActivation(event: SyntheticEvent) {
  event.preventDefault();
  event.stopPropagation();
}

function Button({
  className,
  variant,
  size,
  ref,
  asChild = buttonDefaults.asChild,
  type = buttonDefaults.type,
  loading,
  disabled,
  children,
  'aria-label': ariaLabel,
  title,
  name,
  'data-ai-kind': dataAiKind,
  'data-ai-label': dataAiLabel,
  'data-ai-action': dataAiAction,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  const unavailable = disabled || loading;
  const showSpinner = loading && !asChild;
  const disabledChild = asChild && unavailable &&
    isValidElement<ComponentProps<'a'> & { disabled?: boolean }>(children);
  const content = disabledChild
    ? cloneElement(children, {
        'aria-disabled': true,
        tabIndex: -1,
        onClickCapture: preventActivation,
        onAuxClickCapture: preventActivation,
        onKeyDownCapture: (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            preventActivation(event);
          } else {
            children.props.onKeyDownCapture?.(event);
          }
        },
        ...(children.type === 'a'
          ? { href: undefined, role: children.props.role ?? 'link' }
          : { disabled: true }),
      })
    : children;
  const aiLabel = getAiLabelFallback(
    dataAiLabel,
    typeof ariaLabel === 'string' ? ariaLabel : undefined,
    typeof title === 'string' ? title : undefined,
    undefined,
    name,
    children,
  );

  return (
    <Comp
      ref={ref}
      type={type}
      data-slot="button"
      data-ai-kind={dataAiKind ?? AI_KIND.button}
      data-ai-action={dataAiAction ?? (type === 'submit' ? AI_ACTION.save : undefined)}
      data-ai-label={aiLabel}
      aria-label={ariaLabel}
      title={title}
      name={name}
      {...props}
      onClickCapture={disabledChild ? undefined : props.onClickCapture}
      onAuxClickCapture={disabledChild ? undefined : props.onAuxClickCapture}
      onKeyDownCapture={disabledChild ? undefined : props.onKeyDownCapture}
      disabled={asChild ? undefined : unavailable}
      aria-busy={loading || props['aria-busy']}
      className={cn(
        buttonVariants({ variant, size }),
        showSpinner && 'relative [-webkit-text-fill-color:transparent] [&>:not([data-slot=button-spinner])]:opacity-0',
        asChild && unavailable && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      {asChild ? content : (
        <>
          {children}
          {showSpinner && (
            <span data-slot="button-spinner" aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <Loader2Icon className="size-4 animate-spin" />
            </span>
          )}
        </>
      )}
    </Comp>
  );
}

export {
  Button,
  buttonVariants,
};
