import * as React from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { CheckIcon, ChevronRightIcon, CircleIcon, MinusIcon } from 'lucide-react';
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

type DropdownMenuItemType = {
  label: string;
  isLoading?: boolean;
  subItems?: DropdownMenuItemType[];
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  divider?: boolean;
};

function DropdownMenuRoot({
  modal = false,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return (
    <DropdownMenuPrimitive.Root
      data-slot='dropdown-menu'
      modal={modal}
      {...props}
    />
  );
}
function DropdownMenuPortal({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return (
    <DropdownMenuPrimitive.Portal data-slot='dropdown-menu-portal' {...props} />
  );
}
function DropdownMenuTrigger({
  className,
  children,
  'aria-label': ariaLabel,
  title,
  'data-ai-kind': dataAiKind,
  'data-ai-label': dataAiLabel,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger> & AiDataAttributes) {
  const aiLabel = getAiLabelFallback(
    dataAiLabel,
    typeof ariaLabel === 'string' ? ariaLabel : undefined,
    typeof title === 'string' ? title : undefined,
    undefined,
    undefined,
    children,
  );

  return (
    <DropdownMenuPrimitive.Trigger
      className={cn('cursor-pointer focus-visible:outline-none', className)}
      data-slot='dropdown-menu-trigger'
      data-ai-kind={dataAiKind ?? AI_KIND.button}
      data-ai-label={aiLabel}
      aria-label={ariaLabel}
      title={title}
      {...props}
    >
      {children}
    </DropdownMenuPrimitive.Trigger>
  );
}

function DropdownMenuContentPrimitive(
  {
    className,
    sideOffset = 4,
    ...props
  }: React.ComponentProps<typeof DropdownMenuPrimitive.Content>,
  ref: React.ForwardedRef<HTMLDivElement>
) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        ref={ref}
        data-slot='dropdown-menu-content'
        sideOffset={sideOffset}
        className={cn(
          'min-w-[8rem] p-0.5 text-sm',
          overlaySolidSurfaceClassName,
          overlayLayerClassName,
          'origin-(--radix-dropdown-menu-content-transform-origin)',
          overlayStateAnimationClassName,
          overlaySideAnimationClassName,
          overlayMotionClassName,
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}
function DropdownMenuGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return (
    <DropdownMenuPrimitive.Group data-slot='dropdown-menu-group' {...props} />
  );
}
function preventDisabledActivation(event: React.SyntheticEvent) {
  event.preventDefault();
  event.stopPropagation();
}

function DropdownMenuItem({
  className,
  children,
  disabled,
  onClickCapture,
  onAuxClickCapture,
  'data-ai-kind': dataAiKind,
  'data-ai-label': dataAiLabel,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & AiDataAttributes) {
  const aiLabel = getAiLabelFallback(
    dataAiLabel,
    undefined,
    undefined,
    undefined,
    undefined,
    children,
  );

  return (
    <DropdownMenuPrimitive.Item
      data-slot='dropdown-menu-item'
      data-ai-kind={dataAiKind ?? AI_KIND.button}
      data-ai-label={aiLabel}
      disabled={disabled}
      onClickCapture={disabled ? preventDisabledActivation : onClickCapture}
      onAuxClickCapture={disabled ? preventDisabledActivation : onAuxClickCapture}
      className={cn(
        'relative flex min-h-8 cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1.5',
        'text-popover-foreground',
        'data-[disabled]:cursor-default data-[disabled]:text-muted-foreground data-[disabled]:[&_svg]:text-current',
        'data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground focus-visible:outline-none',
        '[&_svg]:shrink-0 [&_svg]:text-muted-foreground',
        className
      )}
      {...props}
    >
      {children}
    </DropdownMenuPrimitive.Item>
  );
}
function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  'data-ai-kind': dataAiKind,
  'data-ai-label': dataAiLabel,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & AiDataAttributes) {
  const aiLabel = getAiLabelFallback(
    dataAiLabel,
    undefined,
    undefined,
    undefined,
    undefined,
    children,
  );

  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot='dropdown-menu-checkbox-item'
      data-ai-kind={dataAiKind ?? AI_KIND.field}
      data-ai-label={aiLabel}
      className={cn(
        "relative flex min-h-8 cursor-pointer select-none items-center gap-2 rounded-md py-1.5 pr-2 pl-8 text-sm outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      checked={checked}
      {...props}
    >
      <span className='pointer-events-none absolute left-2 flex size-3.5 items-center justify-center'>
        <DropdownMenuPrimitive.ItemIndicator>
          {checked === 'indeterminate' ? (
            <MinusIcon className='size-4' />
          ) : (
            <CheckIcon className='size-4' />
          )}
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
}
function DropdownMenuRadioGroup({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return (
    <DropdownMenuPrimitive.RadioGroup
      data-slot='dropdown-menu-radio-group'
      {...props}
    />
  );
}
function DropdownMenuRadioItem({
  className,
  children,
  'data-ai-kind': dataAiKind,
  'data-ai-label': dataAiLabel,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & AiDataAttributes) {
  const aiLabel = getAiLabelFallback(
    dataAiLabel,
    undefined,
    undefined,
    undefined,
    undefined,
    children,
  );

  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot='dropdown-menu-radio-item'
      data-ai-kind={dataAiKind ?? AI_KIND.field}
      data-ai-label={aiLabel}
      className={cn(
        "relative flex min-h-8 cursor-pointer select-none items-center gap-2 rounded-md py-1.5 pr-2 pl-8 text-sm outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <span className='pointer-events-none absolute left-2 flex size-3.5 items-center justify-center'>
        <DropdownMenuPrimitive.ItemIndicator>
          <CircleIcon className='size-2 fill-current' />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
}
function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean;
}) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot='dropdown-menu-label'
      data-inset={inset}
      className={cn(
        'px-2 py-1.5 text-sm font-medium data-[inset]:pl-8',
        className
      )}
      {...props}
    />
  );
}
function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot='dropdown-menu-separator'
      className={cn('bg-border -mx-1 my-1 h-px', className)}
      {...props}
    />
  );
}
function DropdownMenuShortcut({
  className,
  ...props
}: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot='dropdown-menu-shortcut'
      className={cn(
        'text-muted-foreground ml-auto text-xs tracking-widest',
        className
      )}
      {...props}
    />
  );
}
function DropdownMenuSub({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot='dropdown-menu-sub' {...props} />;
}
function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean;
}) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot='dropdown-menu-sub-trigger'
      data-inset={inset}
      className={cn(
        'flex min-h-8 cursor-pointer select-none items-center rounded-md px-2 py-1.5 text-sm outline-hidden focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground data-[inset]:pl-8',
        '[&_svg]:text-muted-foreground',
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className='ml-auto size-4 text-muted-foreground' />
    </DropdownMenuPrimitive.SubTrigger>
  );
}
function DropdownMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.SubContent
      data-slot='dropdown-menu-sub-content'
      className={cn(
        'min-w-[8rem] p-0.5',
        overlaySolidSurfaceClassName,
        overlayLayerClassName,
        'origin-(--radix-dropdown-menu-content-transform-origin)',
        overlayStateAnimationClassName,
        overlaySideAnimationClassName,
        overlayMotionClassName,
        className
      )}
      {...props}
    />
  );
}

const DropdownMenuContent = React.forwardRef(DropdownMenuContentPrimitive);
DropdownMenuContent.displayName = 'DropdownMenuContent';

export {
  DropdownMenuRoot,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  type DropdownMenuItemType,
};
