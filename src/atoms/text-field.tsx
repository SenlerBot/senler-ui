import * as React from 'react';

import { Input } from './input';
import { Label } from './label';
import { Textarea } from './textarea';
import { cn } from '../lib/utils';

interface TextFieldBaseProps {
  label?: string;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
  size?: 'small' | 'medium';
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  maxRows?: number;
}

type InputTextFieldProps = TextFieldBaseProps &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
    multiline?: false;
    rows?: never;
  };

type MultilineTextFieldProps = TextFieldBaseProps &
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    multiline: true;
    rows?: number;
  };

export type TextFieldProps = InputTextFieldProps | MultilineTextFieldProps;

function setForwardedRef<T>(
  ref: React.ForwardedRef<T>,
  value: T | null
): void {
  if (typeof ref === 'function') {
    ref(value);
    return;
  }

  if (ref) {
    ref.current = value;
  }
}

const sizeClasses = {
  small: 'h-9 text-sm',
  medium: 'h-10 text-base',
};

function positiveRows(count: number | undefined) {
  return count !== undefined && Number.isFinite(count) && count >= 1 ? Math.floor(count) : undefined;
}

function useTextareaRows(initialRows: number, maxRows: number | undefined) {
  const [node, setNode] = React.useState<HTMLTextAreaElement | null>(null);
  const fitRows = React.useCallback(() => {
    if (!node) return;
    if (node.rows !== initialRows) node.rows = initialRows;
    if (!maxRows || maxRows === initialRows || !node.clientHeight) return;

    // Measure wrapped lines at the full available width, including on browsers with classic scrollbars.
    const overflowY = node.style.overflowY;
    node.style.overflowY = 'hidden';
    const style = getComputedStyle(node);
    const lineHeight = parseFloat(style.lineHeight) ||
      (node.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)) / initialRows;
    const extraLines = Math.round((node.scrollHeight - node.clientHeight) / lineHeight);
    if (extraLines > 0) node.rows = Math.min(maxRows, initialRows + extraLines);
    node.style.overflowY = overflowY;
  }, [node, initialRows, maxRows]);

  React.useLayoutEffect(() => {
    if (!node || !maxRows || maxRows === initialRows) return;
    let width = node.clientWidth;
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === width) return;
      width = entry.contentRect.width;
      fitRows();
    });
    observer.observe(node);
    const form = node.form;
    let frame = 0;
    const onReset = () => { frame = requestAnimationFrame(fitRows); };
    form?.addEventListener('reset', onReset);
    node.addEventListener('input', fitRows);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      form?.removeEventListener('reset', onReset);
      node.removeEventListener('input', fitRows);
    };
  }, [node, fitRows, initialRows, maxRows]);

  return { setNode, fitRows };
}

const TextField = React.forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  TextFieldProps
>((props, ref) => {
  const {
    label,
    error,
    helperText,
    fullWidth,
    size = 'medium',
    startAdornment,
    endAdornment,
    className,
    maxRows,
  } = props;

  const generatedId = React.useId();
  const rowLimit = props.multiline ? positiveRows(maxRows) : undefined;
  const requestedRows = positiveRows(props.rows);
  const initialRows = Math.min(requestedRows ?? 2, rowLimit ?? Infinity);
  const { setNode, fitRows } = useTextareaRows(initialRows, rowLimit);
  const setTextareaRef = React.useCallback((node: HTMLTextAreaElement | null) => {
    setNode(node);
    setForwardedRef(ref, node);
  }, [ref, setNode]);
  React.useLayoutEffect(fitRows, [fitRows, props.value, props.defaultValue, props.style, props.multiline, size]);
  const inputId = props.id ?? generatedId;
  const helperId = helperText ? `${generatedId}-helper` : undefined;
  const fieldAttributes = {
    id: inputId,
    'aria-invalid': error || props['aria-invalid'],
    'aria-describedby': [props['aria-describedby'], helperId].filter(Boolean).join(' ') || undefined,
  };
  const containerClass = cn(fullWidth && 'w-full', className);
  const fieldClass = cn(
    sizeClasses[size],
    error && 'border-destructive focus-visible:ring-destructive',
    startAdornment && 'pl-10',
    endAdornment && 'pr-12'
  );

  const renderField = () => {
    if (props.multiline) {
      const {
        multiline: _multiline,
        label: _label,
        error: _error,
        helperText: _helperText,
        fullWidth: _fullWidth,
        size: _size,
        startAdornment: _startAdornment,
        endAdornment: _endAdornment,
        maxRows: _maxRows,
        className: _className,
        rows,
        ...textareaProps
      } = props;

      return (
        <Textarea
          ref={setTextareaRef}
          rows={rows !== undefined || rowLimit ? initialRows : undefined}
          className={cn(fieldClass, 'h-auto field-sizing-fixed', (requestedRows || rowLimit) && 'min-h-0')}
          {...textareaProps}
          {...fieldAttributes}
        />
      );
    }

    const {
      multiline: _multiline,
      label: _label,
      error: _error,
      helperText: _helperText,
      fullWidth: _fullWidth,
      size: _size,
      startAdornment: _startAdornment,
      endAdornment: _endAdornment,
      maxRows: _maxRows,
      className: _className,
      ...inputProps
    } = props;

    return (
      <Input
        ref={(node) => setForwardedRef(ref, node)}
        className={fieldClass}
        {...inputProps}
        {...fieldAttributes}
      />
    );
  };

  return (
    <div className={containerClass}>
      {label ? (
        <Label htmlFor={inputId} className={cn('mb-1.5', error && 'text-destructive')}>
          {label}
        </Label>
      ) : null}

      {startAdornment || endAdornment ? (
        <div className='relative'>
          {renderField()}

          {startAdornment ? (
            <div className='pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 items-center'>
              {startAdornment}
            </div>
          ) : null}

          {endAdornment ? (
            <div className='absolute right-1 top-1/2 flex -translate-y-1/2 items-center'>
              {endAdornment}
            </div>
          ) : null}
        </div>
      ) : (
        renderField()
      )}

      {helperText ? (
        <p
          id={helperId}
          className={cn(
            'mt-1.5 text-xs',
            error ? 'text-destructive' : 'text-muted-foreground'
          )}
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

TextField.displayName = 'TextField';

export { TextField };
