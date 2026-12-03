import * as React from 'react';

import {
  AI_KIND,
  type AiDataAttributes,
  getAiLabelFallback,
} from '../lib/ai-auto-attributes';
import { cn } from '../lib/utils';

type TextareaProps = React.ComponentProps<'textarea'> & AiDataAttributes;

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  TextareaProps
>(({ className, placeholder, readOnly, onKeyDown, 'aria-label': ariaLabel, title, name, 'data-ai-kind': dataAiKind, 'data-ai-label': dataAiLabel, ...props }, ref) => {
  const aiLabel = getAiLabelFallback(
    dataAiLabel,
    typeof ariaLabel === 'string' ? ariaLabel : undefined,
    typeof title === 'string' ? title : undefined,
    placeholder,
    name,
  );

  return (
    <textarea
      ref={ref}
      data-slot='textarea'
      data-ai-kind={dataAiKind ?? AI_KIND.field}
      data-ai-label={aiLabel}
      placeholder={placeholder}
      aria-label={ariaLabel}
      title={title}
      name={name}
      readOnly={readOnly}
      onKeyDown={readOnly ? (event) => {
        onKeyDown?.(event);
        const selectAll = (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey
          && (event.code === 'KeyA' || event.key.toLowerCase() === 'a');
        if (selectAll && !event.defaultPrevented) {
          // Some browsers select the whole page when a read-only textarea has focus.
          event.preventDefault();
          event.currentTarget.select();
        }
      } : onKeyDown}
      className={cn(
        'border-input-border placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 flex field-sizing-content min-h-16 w-full min-w-0 resize-none rounded-md border bg-transparent px-3 py-2 text-base outline-none disabled:cursor-not-allowed disabled:border-input disabled:opacity-50 md:text-sm',
        'focus-visible:input-focus-ring aria-invalid:input-error-ring',
        className
      )}
      {...props}
    />
  );
});

Textarea.displayName = 'Textarea';

export { Textarea };
