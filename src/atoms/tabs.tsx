import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../lib/utils';
import { cva, type VariantProps } from 'class-variance-authority';
import { literalKeys } from '../lib/literal-keys';
import {
  AI_KIND,
  type AiDataAttributes,
  getAiLabelFallback,
} from '../lib/ai-auto-attributes';

export const tabsListVariantClasses = {
  default: 'gap-[2px] rounded-full bg-muted px-1 py-1',
  underline: 'gap-6 border-b border-border',
} as const;

export const tabsListVariantOptions = literalKeys(tabsListVariantClasses);

export type TabsListVariant = (typeof tabsListVariantOptions)[number];

export const tabsListSizeClasses = {
  small: 'h-7',
  medium: 'h-8',
  large: 'h-10',
} as const;

export const tabsListSizeOptions = literalKeys(tabsListSizeClasses);

export type TabsListSize = (typeof tabsListSizeOptions)[number];

export const tabsListDefaults = {
  variant: 'default',
  size: 'medium',
} as const satisfies {
  variant: TabsListVariant;
  size: TabsListSize;
};

export const tabsTriggerDefaults = {
  variant: 'default',
} as const satisfies {
  variant: TabsListVariant;
};

export const tabsTriggerVariantClasses = {
  default:
    'data-[state=active]:bg-background box-border rounded-full px-[6px] py-1 text-[13px] font-medium leading-4 tracking-[-0.0325px] text-foreground',
  underline:
    'relative h-full pb-3 pt-0 px-0 text-[15px] font-normal text-muted-foreground data-[state=active]:font-semibold data-[state=active]:text-foreground data-[state=active]:after:absolute data-[state=active]:after:bottom-0 data-[state=active]:after:left-0 data-[state=active]:after:right-0 data-[state=active]:after:h-[2px] data-[state=active]:after:bg-primary',
} as const;

export const tabsTriggerSizeClasses = {
  small: 'text-xs',
  medium: 'text-[13px]',
  large: 'text-sm',
} as const;

const tabListVariants = cva('inline-flex items-center', {
  variants: {
    variant: tabsListVariantClasses,
    size: tabsListSizeClasses,
  },
  defaultVariants: {
    variant: tabsListDefaults.variant,
    size: tabsListDefaults.size,
  },
});

const tabTriggerVariants = cva(
  'inline-flex items-center justify-center gap-1.5 whitespace-nowrap outline-none transition-colors disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: tabsTriggerVariantClasses,
      size: tabsTriggerSizeClasses,
    },
    compoundVariants: [
      {
        variant: 'default',
        size: 'small',
        className: 'h-5',
      },
      {
        variant: 'default',
        size: 'medium',
        className: 'h-6',
      },
      {
        variant: 'default',
        size: 'large',
        className: 'h-8',
      },
    ],
    defaultVariants: {
      variant: tabsTriggerDefaults.variant,
      size: tabsListDefaults.size,
    },
  },
);

// Tabs Root Component
function TabsRoot({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn('flex flex-col', className)}
      {...props}
    />
  );
}

type TabsListProps = React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabListVariants> & {
    variant?: TabsListVariant;
    size?: TabsListSize;
  };

type TabsTriggerProps = React.ComponentProps<typeof TabsPrimitive.Trigger> &
  AiDataAttributes & {
    variant?: TabsListVariant;
    count?: number;
  };

function TabsTrigger({
  variant,
  count,
  className,
  children,
  'data-ai-kind': dataAiKind,
  'data-ai-label': dataAiLabel,
  onPointerDown,
  onKeyDown,
  onBlur,
  ...props
}: TabsTriggerProps) {
  const [pointerFocus, setPointerFocus] = React.useState(false);
  const listElement = React.useContext(TabsListContext);
  const effectiveVariant =
    variant || listElement?.variant || tabsTriggerDefaults.variant;
  const effectiveSize = listElement?.size || tabsListDefaults.size;
  const aiLabel = getAiLabelFallback(
    dataAiLabel,
    undefined,
    undefined,
    undefined,
    undefined,
    children,
  );

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      data-ai-kind={dataAiKind ?? AI_KIND.tab}
      data-ai-label={aiLabel}
      className={cn(
        tabTriggerVariants({ variant: effectiveVariant, size: effectiveSize }),
        !pointerFocus &&
          'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
      )}
      {...props}
      onPointerDown={(event) => {
        // Radix focuses on mousedown, which can retain the browser's keyboard-focus outline.
        if (event.button === 0) setPointerFocus(true);
        onPointerDown?.(event);
      }}
      onKeyDown={(event) => {
        setPointerFocus(false);
        onKeyDown?.(event);
      }}
      onBlur={(event) => {
        setPointerFocus(false);
        onBlur?.(event);
      }}
    >
      {children}
      {count !== undefined && count > 0 && (
        <span className="text-muted-foreground font-normal">{count}</span>
      )}
    </TabsPrimitive.Trigger>
  );
}

const TabsListContext = React.createContext<{
  variant?: TabsListVariant;
  size?: TabsListSize;
} | null>(null);

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  TabsListProps
>(
  (
    {
      size = tabsListDefaults.size,
      variant = tabsListDefaults.variant,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <TabsListContext.Provider value={{ variant, size }}>
        <TabsPrimitive.List
          ref={ref}
          data-slot="tabs-list"
          data-variant={variant}
          className={cn(
            tabListVariants({ size, variant }),
            'w-fit max-w-full self-start',
            className,
          )}
          {...props}
        >
          {children}
        </TabsPrimitive.List>
      </TabsListContext.Provider>
    );
  },
);
TabsList.displayName = 'TabsList';

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn('flex-1 outline-none w-full data-[state=inactive]:hidden', className)}
      {...props}
    />
  );
}

export { TabsRoot, TabsList, TabsTrigger, TabsContent };
