import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check, Minus } from 'lucide-react';
import {
  AI_KIND,
  type AiDataAttributes,
  getAiLabelFallback,
} from '../lib/ai-auto-attributes';
import { cn } from '../lib/utils';

interface CheckBoxProps
  extends React.ComponentProps<typeof CheckboxPrimitive.Root>,
    AiDataAttributes {
  label?: React.ReactNode;
  tooltip?: React.ReactNode;
}

function CheckBox({ className, label, tooltip, id, 'aria-label': ariaLabel, title, name, 'data-ai-kind': dataAiKind, 'data-ai-label': dataAiLabel, ...props }: CheckBoxProps) {
  const generatedId = React.useId();
  const checkboxId = id || generatedId;
  const aiLabel = getAiLabelFallback(
    dataAiLabel,
    typeof ariaLabel === 'string' ? ariaLabel : undefined,
    typeof title === 'string' ? title : undefined,
    undefined,
    name,
    label,
  );

  return (
    <div className='flex min-w-0 items-center'>
      <div className='flex min-w-0'>
        <CheckboxPrimitive.Root
          id={checkboxId}
          data-slot='checkbox'
          data-ai-kind={dataAiKind ?? AI_KIND.field}
          data-ai-label={aiLabel}
          aria-label={ariaLabel}
          title={title}
          name={name}
          className={cn(
            'peer size-4 shrink-0 rounded border shadow-xs transition-all outline-none cursor-pointer',
            'data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground data-[state=checked]:not-aria-invalid:border-primary',
            'data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground data-[state=indeterminate]:not-aria-invalid:border-primary',
            'data-[state=unchecked]:bg-muted data-[state=unchecked]:not-aria-invalid:border-border',
            'not-aria-invalid:hover:border-primary aria-invalid:border-input-error',
            'focus-visible:ring-input-focus/30 focus-visible:ring-[3px] forced-colors:focus-visible:outline-auto',
            'disabled:cursor-not-allowed disabled:opacity-50',
            className
          )}
          {...props}
        >
          <CheckboxPrimitive.Indicator
            data-slot='checkbox-indicator'
            className='group/indicator flex items-center justify-center text-current'
          >
            <Check aria-hidden="true" className='size-3.5 stroke-[3] group-data-[state=indeterminate]/indicator:hidden' />
            <Minus aria-hidden="true" className='hidden size-3.5 stroke-[3] group-data-[state=indeterminate]/indicator:block' />
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>

        {label && (
          <label
            htmlFor={checkboxId}
            className='ml-2 min-w-0 text-sm leading-4 cursor-pointer select-none [overflow-wrap:anywhere]'
          >
            {label}
          </label>
        )}
      </div>

      {tooltip && <div className='ml-2 shrink-0'>{tooltip}</div>}
    </div>
  );
}

export { CheckBox };
