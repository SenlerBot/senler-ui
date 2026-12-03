import * as React from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import {
  overlayLayerClassName,
  overlayMotionClassName,
  overlaySideAnimationClassName,
  overlaySolidSurfaceClassName,
  overlayStateAnimationClassName,
} from '../lib/overlay-styles';
import {
  AI_KIND,
  type AiDataAttributes,
  getAiLabelFallback,
} from '../lib/ai-auto-attributes';
import { cn } from '../lib/utils';

export const selectContentPositionOptions = ['popper', 'item-aligned'] as const;

export type SelectContentPosition = (typeof selectContentPositionOptions)[number];

export const selectContentDefaults = {
  position: 'popper',
} as const satisfies {
  position: SelectContentPosition;
};

const Select = SelectPrimitive.Root;

const SelectGroup = SelectPrimitive.Group;

const SelectValue = SelectPrimitive.Value;

export const selectTriggerBaseClasses = cn(
  'flex min-h-8 w-full min-w-0 cursor-pointer items-center justify-between gap-1 rounded-lg border border-input-border bg-background px-2 py-1.5 text-start text-sm outline-none transition-[color,border-color,box-shadow]',
  'focus-visible:input-focus-ring data-[state=open]:not-aria-invalid:input-focus-ring aria-invalid:input-error-ring disabled:cursor-not-allowed disabled:border-input disabled:opacity-50',
);

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & AiDataAttributes
>(({ className, children, 'aria-label': ariaLabel, title, 'data-ai-kind': dataAiKind, 'data-ai-label': dataAiLabel, ...props }, ref) => {
  const aiLabel = getAiLabelFallback(
    dataAiLabel,
    typeof ariaLabel === 'string' ? ariaLabel : undefined,
    typeof title === 'string' ? title : undefined,
    undefined,
    undefined,
    children,
  );

  return (
    <SelectPrimitive.Trigger
      ref={ref}
      data-slot="select-trigger"
      className={cn(
        selectTriggerBaseClasses,
        '[&>span]:min-w-0 [&>span]:line-clamp-1',
        className
      )}
      data-ai-kind={dataAiKind ?? AI_KIND.field}
      data-ai-label={aiLabel}
      aria-label={ariaLabel}
      title={title}
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
});
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

const SelectScrollUpButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollUpButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollUpButton
    ref={ref}
    className={cn(
      'flex cursor-pointer items-center justify-center py-1',
      className
    )}
    {...props}
  >
    <ChevronUp className="h-4 w-4" />
  </SelectPrimitive.ScrollUpButton>
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;

const SelectScrollDownButton = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.ScrollDownButton>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.ScrollDownButton
    ref={ref}
    className={cn(
      'flex cursor-pointer items-center justify-center py-1',
      className
    )}
    {...props}
  >
    <ChevronDown className="h-4 w-4" />
  </SelectPrimitive.ScrollDownButton>
));
SelectScrollDownButton.displayName =
  SelectPrimitive.ScrollDownButton.displayName;

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content> & {
    position?: SelectContentPosition;
  }
>(({ className, children, position = selectContentDefaults.position, ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        'relative max-h-96 min-w-[8rem] max-w-[calc(100vw-1.25rem)]',
        overlaySolidSurfaceClassName,
        overlayLayerClassName,
        overlayStateAnimationClassName,
        overlaySideAnimationClassName,
        overlayMotionClassName,
        position === 'popper' &&
          'min-w-[min(max(8rem,var(--radix-select-trigger-width)),var(--radix-select-content-available-width))] max-w-[var(--radix-select-content-available-width)] max-h-[min(24rem,var(--radix-select-content-available-height))] data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
        className
      )}
      position={position}
      {...props}
    >
      <SelectScrollUpButton />
      <SelectPrimitive.Viewport
        className={cn(
          'min-w-0 p-1',
          position === 'popper' && 'w-full'
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
      <SelectScrollDownButton />
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName;

const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Label
    ref={ref}
    className={cn('px-2 py-1.5 text-xs font-medium text-muted-foreground', className)}
    {...props}
  />
));
SelectLabel.displayName = SelectPrimitive.Label.displayName;

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> & AiDataAttributes
>(({ className, children, 'data-ai-kind': dataAiKind, 'data-ai-label': dataAiLabel, ...props }, ref) => {
  const aiLabel = getAiLabelFallback(
    dataAiLabel,
    undefined,
    undefined,
    undefined,
    undefined,
    children,
  );

  return (
    <SelectPrimitive.Item
      ref={ref}
      className={cn(
        'relative flex min-h-8 w-full min-w-0 cursor-pointer select-none items-center rounded-md py-1.5 pr-2 pl-8 text-sm wrap-anywhere outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className
      )}
      data-ai-kind={dataAiKind ?? AI_KIND.listItem}
      data-ai-label={aiLabel}
      {...props}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <Check className="h-4 w-4" />
        </SelectPrimitive.ItemIndicator>
      </span>

      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
});
SelectItem.displayName = SelectPrimitive.Item.displayName;

const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <SelectPrimitive.Separator
    ref={ref}
    className={cn('-mx-0.5 my-1 h-px bg-border', className)}
    {...props}
  />
));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectScrollUpButton,
  SelectScrollDownButton,
};
