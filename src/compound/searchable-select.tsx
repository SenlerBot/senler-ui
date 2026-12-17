import { cloneElement, createElement, isValidElement, useId, useMemo, type ComponentProps, type ComponentType, type ReactNode } from 'react';
import { Check, ChevronDown, XIcon } from 'lucide-react';
import ReactSelect, {
  components as reactSelectComponents,
  type ClearIndicatorProps,
  type DropdownIndicatorProps,
  type GroupBase,
  type MultiValueRemoveProps,
  type OptionProps,
  type Props as ReactSelectProps,
  type ValueContainerProps,
} from 'react-select';
import ReactAsyncSelect, {
  type AsyncProps as ReactAsyncSelectProps,
} from 'react-select/async';

import { FieldDescription, FieldError } from '../atoms/field';
import { Label } from '../atoms/label';
import {
  overlayLayerClassName,
  overlaySolidSurfaceClassName,
} from '../lib/overlay-styles';
import type { AiDataAttributes } from '../lib/ai-auto-attributes';
import { cn } from '../lib/utils';

export const searchableSelectDefaults = {
  dropdownIndicator: true,
  loadingMessage: 'Loading...',
  noOptionsMessage: 'No options',
  placeholder: 'Select...',
} as const satisfies {
  dropdownIndicator: boolean;
  loadingMessage: string;
  noOptionsMessage: string;
  placeholder: string;
};

type ReactSelectClassNames<OptionType, IsMulti extends boolean> =
  ReactSelectProps<OptionType, IsMulti, GroupBase<OptionType>>['classNames'];

type SearchableSelectOwnProps = {
  'aria-describedby'?: string;
  dropdownIndicator?: boolean;
  error?: boolean;
  helperText?: ReactNode;
  label?: ReactNode;
  wrapperProps?: ComponentProps<'div'> & AiDataAttributes;
};

export type SearchableSelectProps<
  OptionType,
  IsMulti extends boolean = false,
> = ReactSelectProps<OptionType, IsMulti, GroupBase<OptionType>> &
  SearchableSelectOwnProps;

export type AsyncSearchableSelectProps<
  OptionType,
  IsMulti extends boolean = false,
> = ReactAsyncSelectProps<OptionType, IsMulti, GroupBase<OptionType>> &
  SearchableSelectOwnProps;

function getNoOptionsMessage() {
  return searchableSelectDefaults.noOptionsMessage;
}

function getLoadingMessage() {
  return searchableSelectDefaults.loadingMessage;
}

function buildSearchableSelectClassNames<
  OptionType,
  IsMulti extends boolean,
>(
  invalid: SearchableSelectProps<OptionType, IsMulti>['aria-invalid'],
  classNames: ReactSelectClassNames<OptionType, IsMulti>,
): ReactSelectClassNames<OptionType, IsMulti> {
  return {
    clearIndicator: (state) =>
      cn(
        'flex cursor-pointer items-center px-2 text-muted-foreground transition-colors hover:text-foreground',
        classNames?.clearIndicator?.(state),
      ),
    container: (state) => cn('w-full', classNames?.container?.(state)),
    control: (state) =>
      cn(
        'min-h-10 rounded-md border bg-background text-sm transition-colors',
        invalid && invalid !== 'false'
          ? 'input-error-ring'
          : 'border-input-border focus-within:input-focus-ring',
        // react-select sets cursor: default on controls and options even in unstyled mode.
        state.isDisabled ? 'cursor-not-allowed! opacity-50' : 'cursor-pointer!',
        classNames?.control?.(state),
      ),
    dropdownIndicator: (state) =>
      cn(
        'flex cursor-pointer items-center px-2 text-muted-foreground transition-colors hover:text-foreground',
        state.selectProps.menuIsOpen ? 'rotate-180' : null,
        classNames?.dropdownIndicator?.(state),
      ),
    group: (state) => cn('px-1 py-1', classNames?.group?.(state)),
    groupHeading: (state) =>
      cn(
        'px-2 py-1.5 text-xs font-medium text-muted-foreground',
        classNames?.groupHeading?.(state),
      ),
    indicatorsContainer: (state) =>
      cn('shrink-0', classNames?.indicatorsContainer?.(state)),
    input: (state) => cn('text-foreground', classNames?.input?.(state)),
    loadingIndicator: (state) =>
      cn('px-2 text-muted-foreground', classNames?.loadingIndicator?.(state)),
    loadingMessage: (state) =>
      cn(
        'px-3 py-2 text-sm text-muted-foreground',
        classNames?.loadingMessage?.(state),
      ),
    menu: (state) =>
      cn(
        overlayLayerClassName,
        'mt-1',
        overlaySolidSurfaceClassName,
        classNames?.menu?.(state),
      ),
    menuList: (state) =>
      cn('max-h-72 overflow-auto p-1', classNames?.menuList?.(state)),
    menuPortal: (state) =>
      cn(overlayLayerClassName, classNames?.menuPortal?.(state)),
    multiValue: (state) =>
      cn(
        'm-0 flex h-[22px] items-center overflow-hidden rounded border border-border bg-background',
        classNames?.multiValue?.(state),
      ),
    multiValueLabel: (state) =>
      cn(
        'flex items-center px-1.5 text-xs text-foreground',
        classNames?.multiValueLabel?.(state),
      ),
    multiValueRemove: (state) =>
      cn(
        'flex h-full cursor-pointer items-center border-l border-border px-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
        classNames?.multiValueRemove?.(state),
      ),
    noOptionsMessage: (state) =>
      cn(
        'px-3 py-2 text-sm text-muted-foreground',
        classNames?.noOptionsMessage?.(state),
      ),
    option: (state) =>
      cn(
        'relative rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors',
        state.isSelected || state.isFocused
          ? 'bg-accent/50 text-accent-foreground'
          : 'text-popover-foreground',
        state.isDisabled ? 'cursor-not-allowed! opacity-50' : 'cursor-pointer!',
        classNames?.option?.(state),
      ),
    placeholder: (state) =>
      cn('text-muted-foreground', classNames?.placeholder?.(state)),
    singleValue: (state) =>
      cn('text-foreground', classNames?.singleValue?.(state)),
    valueContainer: (state) =>
      cn(
        'flex min-h-10 flex-1 items-center gap-1 px-3 py-1 [&_input]:cursor-[inherit]',
        !state.isDisabled && state.selectProps.menuIsOpen && state.selectProps.isSearchable
          ? 'cursor-text'
          : null,
        classNames?.valueContainer?.(state),
      ),
  };
}

function SearchableSelectOption<
  OptionType,
  IsMulti extends boolean,
  Group extends GroupBase<OptionType>,
>(props: OptionProps<OptionType, IsMulti, Group>) {
  return (
    <reactSelectComponents.Option {...props}>
      {props.isSelected ? (
        <span
          className='absolute inset-y-0 left-2 flex items-center'
          aria-hidden='true'
        >
          <Check className='size-4' />
        </span>
      ) : null}
      {props.children}
    </reactSelectComponents.Option>
  );
}

function SearchableSelectDropdownIndicator<
  OptionType,
  IsMulti extends boolean,
  Group extends GroupBase<OptionType>,
>(props: DropdownIndicatorProps<OptionType, IsMulti, Group>) {
  return (
    <reactSelectComponents.DropdownIndicator {...props}>
      <ChevronDown className='size-4' />
    </reactSelectComponents.DropdownIndicator>
  );
}

function SearchableSelectClearIndicator<
  OptionType,
  IsMulti extends boolean,
  Group extends GroupBase<OptionType>,
>(props: ClearIndicatorProps<OptionType, IsMulti, Group>) {
  return (
    <reactSelectComponents.ClearIndicator {...props}>
      <XIcon className='size-4' />
    </reactSelectComponents.ClearIndicator>
  );
}

function SearchableSelectMultiValueRemove<
  OptionType,
  IsMulti extends boolean,
  Group extends GroupBase<OptionType>,
>(props: MultiValueRemoveProps<OptionType, IsMulti, Group>) {
  return (
    <reactSelectComponents.MultiValueRemove {...props}>
      <XIcon className='size-3.5' />
    </reactSelectComponents.MultiValueRemove>
  );
}

type SelectValueContainerProps<Option, IsMulti extends boolean> =
  ValueContainerProps<Option, IsMulti, GroupBase<Option>>;

function withFieldDescription<Option, IsMulti extends boolean>(
  Container: ComponentType<SelectValueContainerProps<Option, IsMulti>>,
) {
  return function FieldValueContainer(props: SelectValueContainerProps<Option, IsMulti> & {
    selectProps: { 'aria-describedby'?: string };
  }) {
    const description = props.selectProps['aria-describedby'];
    if (!description) return <Container {...props} />;

    // Both the searchable input and the read-only combobox live in this slot.
    // Preserve react-select's own placeholder/live-region ID and the shape of custom children.
    function describeInput(child: ReactNode) {
      if (!isValidElement<ComponentProps<'input'>>(child) || child.props.role !== 'combobox') return child;
      return cloneElement(child, {
        'aria-describedby': [child.props['aria-describedby'], description].filter(Boolean).join(' '),
      });
    }

    if (Array.isArray(props.children)) {
      // react-select passes the value and the input as separate, positional children.
      return createElement(Container, props, ...props.children.map(describeInput));
    }
    return <Container {...props}>{describeInput(props.children)}</Container>;
  };
}

function useSearchableSelectComponents<
  OptionType,
  IsMulti extends boolean,
>(
  dropdownIndicator: boolean | undefined,
  components: SearchableSelectProps<OptionType, IsMulti>['components'],
) {
  const Container = components?.ValueContainer ?? reactSelectComponents.ValueContainer;
  const ValueContainer = useMemo(() => withFieldDescription<OptionType, IsMulti>(Container), [Container]);
  return {
    ClearIndicator: SearchableSelectClearIndicator,
    DropdownIndicator: dropdownIndicator
      ? SearchableSelectDropdownIndicator
      : null,
    IndicatorSeparator: null,
    MultiValueRemove: SearchableSelectMultiValueRemove,
    Option: SearchableSelectOption,
    ...components,
    ValueContainer,
  } satisfies SearchableSelectProps<OptionType, IsMulti>['components'];
}

function useFieldIds(
  inputId: string | undefined,
  helperText: ReactNode,
  externalDescription: string | undefined,
) {
  const generatedId = useId();
  const helperId = helperText != null && typeof helperText !== 'boolean' && helperText !== ''
    ? `${generatedId}-helper` : undefined;
  return {
    inputId: inputId || generatedId,
    helperId,
    describedBy: [externalDescription, helperId].filter(Boolean).join(' ') || undefined,
  };
}

function SearchableSelectField({
  children,
  error,
  helperText,
  helperId,
  inputId,
  label,
  wrapperProps,
}: {
  children: ReactNode;
  error?: boolean;
  helperText?: ReactNode;
  helperId?: string;
  inputId?: string;
  label?: ReactNode;
  wrapperProps?: ComponentProps<'div'>;
}) {
  return (
    <div data-slot='searchable-select-field' {...wrapperProps}>
      {label ? (
        <Label htmlFor={inputId} className='mb-1.5 text-sm'>
          {label}
        </Label>
      ) : null}

      {children}

      {error && helperId ? <FieldError id={helperId}>{helperText}</FieldError> : null}
      {!error && helperId ? (
        <FieldDescription id={helperId} className='mt-1.5'>{helperText}</FieldDescription>
      ) : null}
    </div>
  );
}

export function SearchableSelect<
  OptionType,
  IsMulti extends boolean = false,
>({
  classNames,
  components,
  dropdownIndicator = searchableSelectDefaults.dropdownIndicator,
  error,
  helperText,
  inputId,
  label,
  loadingMessage,
  noOptionsMessage,
  placeholder,
  unstyled,
  wrapperProps,
  ...props
}: SearchableSelectProps<OptionType, IsMulti>) {
  const invalid = error || props['aria-invalid'];
  const field = useFieldIds(inputId, helperText, props['aria-describedby']);
  const selectComponents = useSearchableSelectComponents<OptionType, IsMulti>(dropdownIndicator, components);
  return (
    <SearchableSelectField
      error={error}
      helperText={helperText}
      helperId={field.helperId}
      inputId={field.inputId}
      label={label}
      wrapperProps={wrapperProps}
    >
      <ReactSelect
        {...props}
        aria-invalid={invalid}
        aria-describedby={field.describedBy}
        aria-errormessage={props['aria-errormessage'] ?? (error ? field.helperId : undefined)}
        classNames={buildSearchableSelectClassNames(invalid, classNames)}
        components={selectComponents}
        inputId={field.inputId}
        loadingMessage={loadingMessage ?? getLoadingMessage}
        noOptionsMessage={noOptionsMessage ?? getNoOptionsMessage}
        placeholder={placeholder ?? searchableSelectDefaults.placeholder}
        unstyled={unstyled ?? true}
      />
    </SearchableSelectField>
  );
}

export function AsyncSearchableSelect<
  OptionType,
  IsMulti extends boolean = false,
>({
  classNames,
  components,
  dropdownIndicator = searchableSelectDefaults.dropdownIndicator,
  error,
  helperText,
  inputId,
  label,
  loadingMessage,
  noOptionsMessage,
  placeholder,
  unstyled,
  wrapperProps,
  ...props
}: AsyncSearchableSelectProps<OptionType, IsMulti>) {
  const invalid = error || props['aria-invalid'];
  const field = useFieldIds(inputId, helperText, props['aria-describedby']);
  const selectComponents = useSearchableSelectComponents<OptionType, IsMulti>(dropdownIndicator, components);
  return (
    <SearchableSelectField
      error={error}
      helperText={helperText}
      helperId={field.helperId}
      inputId={field.inputId}
      label={label}
      wrapperProps={wrapperProps}
    >
      <ReactAsyncSelect
        {...props}
        aria-invalid={invalid}
        aria-describedby={field.describedBy}
        aria-errormessage={props['aria-errormessage'] ?? (error ? field.helperId : undefined)}
        classNames={buildSearchableSelectClassNames(invalid, classNames)}
        components={selectComponents}
        inputId={field.inputId}
        loadingMessage={loadingMessage ?? getLoadingMessage}
        noOptionsMessage={noOptionsMessage ?? getNoOptionsMessage}
        placeholder={placeholder ?? searchableSelectDefaults.placeholder}
        unstyled={unstyled ?? true}
      />
    </SearchableSelectField>
  );
}
