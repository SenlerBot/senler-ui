import { ComponentProps, forwardRef, ReactNode, useId } from 'react';
import { Input } from './input';
import {
  Field,
  FieldError,
  FieldLabel,
  FieldDescription,
} from './field';
import { cn } from '../lib/utils/cn';

interface Props extends ComponentProps<typeof Input> {
  label?: string;
  error?: boolean;
  helperText?: string;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
}

function hasAdornment(node: ReactNode) {
  return node != null && typeof node !== 'boolean' && node !== '';
}

export const InputField = forwardRef<HTMLInputElement, Props>(
  (
    { id, label, startAdornment, endAdornment, error, helperText, className, ...props },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const helperId = helperText ? `${generatedId}-helper` : undefined;
    const describedBy = [props['aria-describedby'], helperId].filter(Boolean).join(' ');
    const hasStart = hasAdornment(startAdornment);
    const hasEnd = hasAdornment(endAdornment);

    return (
      <Field className='gap-1'>
        {label && <FieldLabel htmlFor={inputId}>{label}</FieldLabel>}
        <div
          className={hasStart || hasEnd ? 'input-field-group' : undefined}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              event.currentTarget.querySelector('input')?.focus();
            }
          }}
        >
          {hasStart && (
            <span className='pointer-events-none flex min-w-0 items-center ps-3 text-sm text-muted-foreground [overflow-wrap:anywhere]'>
              {startAdornment}
            </span>
          )}
          <Input
            {...props}
            id={inputId}
            ref={ref}
            aria-invalid={error || props['aria-invalid']}
            aria-describedby={describedBy || undefined}
            className={cn(hasStart && 'ps-2', hasEnd && 'pe-2', className)}
          />
          {hasEnd && (
            <span className='pointer-events-none flex min-w-0 items-center pe-3 text-sm text-muted-foreground [overflow-wrap:anywhere]'>
              {endAdornment}
            </span>
          )}
        </div>

        {error && helperText && <FieldError id={helperId}>{helperText}</FieldError>}
        {!error && helperText && (
          <FieldDescription id={helperId}>{helperText}</FieldDescription>
        )}
      </Field>
    );
  }
);

InputField.displayName = 'InputField';
