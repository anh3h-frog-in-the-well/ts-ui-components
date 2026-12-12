"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type Ref,
  type ReactNode,
  type UIEvent,
} from "react";

export interface ComboboxOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ComboboxBaseProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    | "defaultValue"
    | "multiple"
    | "name"
    | "onChange"
    | "required"
    | "role"
    | "type"
    | "value"
  > {
  ref?: Ref<HTMLInputElement>;
  options: readonly ComboboxOption[];
  name?: string;
  label?: ReactNode;
  placeholder?: string;
  emptyMessage?: ReactNode;
  hasMore?: boolean;
  loading?: boolean;
  loadingMessage?: ReactNode;
  onLoadMore?: () => void;
  required?: boolean;
}

export type ComboboxPropsWithSelection =
  | (ComboboxBaseProps & {
      multiple?: false;
      value?: string;
      defaultValue?: string;
      onValueChange?: (value: string) => void;
    })
  | (ComboboxBaseProps & {
      multiple: true;
      value?: readonly string[];
      defaultValue?: readonly string[];
      onValueChange?: (value: string[]) => void;
    });

export type ComboboxProps = ComboboxPropsWithSelection;

const inputStyles =
  "h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 pr-10 text-sm text-slate-950 shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:focus-visible:ring-slate-100 dark:focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50 dark:placeholder:text-slate-500";

const listboxStyles =
  "absolute left-0 top-full z-20 mt-1 max-h-60 w-full overflow-auto rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-900";

function findEnabledIndex(
  options: readonly ComboboxOption[],
  startIndex: number,
  direction: 1 | -1,
) {
  if (options.length === 0) return -1;

  const start = startIndex < 0 ? (direction === 1 ? -1 : 0) : startIndex;
  for (let offset = 1; offset <= options.length; offset += 1) {
    const index =
      (start + direction * offset + options.length) % options.length;
    if (!options[index].disabled) return index;
  }
  return -1;
}

export function Combobox({
  autoComplete,
  className = "",
  defaultValue,
  disabled = false,
  emptyMessage = "No options found.",
  form,
  id,
  hasMore = false,
  label,
  loading = false,
  loadingMessage = "Loading options...",
  multiple,
  name,
  onBlur,
  onClick,
  onFocus,
  onKeyDown,
  onLoadMore,
  onValueChange,
  options,
  placeholder = "Select an option...",
  ref,
  required = false,
  value,
  ...inputProps
}: ComboboxProps) {
  const generatedId = useId();
  const inputId = id ?? `${generatedId}-input`;
  const listboxId = `${generatedId}-listbox`;
  const [uncontrolledValue, setUncontrolledValue] = useState<
    string | readonly string[] | undefined
  >(defaultValue);
  const [query, setQuery] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const loadMoreRequested = useRef(false);
  const inputElementRef = useRef<HTMLInputElement | null>(null);
  const selectedValue = value === undefined ? uncontrolledValue : value;
  const selectedValues =
    typeof selectedValue === "string"
      ? selectedValue
        ? [selectedValue]
        : []
      : (selectedValue ?? []);
  const selectedOption = options.find(
    (option) => option.value === selectedValues[0],
  );
  const selectedOptions = selectedValues.map((selected) => ({
    value: selected,
    label: options.find((option) => option.value === selected)?.label ?? selected,
  }));
  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes((query ?? "").trim().toLowerCase()),
  );
  const activeOption =
    activeIndex >= 0 ? filteredOptions[activeIndex] : undefined;

  const setInputRef = useCallback(
    (element: HTMLInputElement | null) => {
      inputElementRef.current = element;
      if (typeof ref === "function") {
        ref(element);
      } else if (ref) {
        ref.current = element;
      }
    },
    [ref],
  );

  useEffect(() => {
    if (!loading) loadMoreRequested.current = false;
  }, [loading, options.length]);

  useEffect(() => {
    inputElementRef.current?.setCustomValidity(
      required && selectedValues.length === 0
        ? "Please select an option."
        : "",
    );
  }, [required, selectedValues.length]);

  function handleListScroll(event: UIEvent<HTMLDivElement>) {
    const element = event.currentTarget;
    if (
      !onLoadMore ||
      !hasMore ||
      loading ||
      loadMoreRequested.current ||
      element.scrollTop + element.clientHeight < element.scrollHeight - 24
    ) {
      return;
    }

    loadMoreRequested.current = true;
    onLoadMore();
  }

  function getInitialActiveIndex(direction: 1 | -1 = 1) {
    const selectedIndex = filteredOptions.findIndex(
      (option) =>
        selectedValues.includes(option.value) && !option.disabled,
    );
    if (selectedIndex >= 0) return selectedIndex;
    return findEnabledIndex(filteredOptions, -1, direction);
  }

  function openOptions(direction: 1 | -1 = 1) {
    if (disabled) return;
    setIsOpen(true);
    setActiveIndex(getInitialActiveIndex(direction));
  }

  function selectOption(option: ComboboxOption) {
    if (option.disabled) return;
    if (multiple) {
      const nextValues = selectedValues.includes(option.value)
        ? selectedValues.filter((selected) => selected !== option.value)
        : [...selectedValues, option.value];
      if (value === undefined) setUncontrolledValue(nextValues);
      onValueChange?.(nextValues);
      setQuery("");
      setIsOpen(true);
      setActiveIndex(filteredOptions.findIndex((item) => item.value === option.value));
    } else {
      if (value === undefined) setUncontrolledValue(option.value);
      onValueChange?.(option.value);
      setQuery(null);
      setIsOpen(false);
      setActiveIndex(-1);
    }
  }

  function removeSelection(selected: string) {
    if (multiple) {
      const nextValues = selectedValues.filter((item) => item !== selected);
      if (value === undefined) setUncontrolledValue(nextValues);
      onValueChange?.(nextValues);
    } else {
      if (value === undefined) setUncontrolledValue("");
      onValueChange?.("");
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) {
          openOptions(1);
        } else {
          setActiveIndex(findEnabledIndex(filteredOptions, activeIndex, 1));
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!isOpen) {
          openOptions(-1);
        } else {
          setActiveIndex(findEnabledIndex(filteredOptions, activeIndex, -1));
        }
        break;
      case "Enter":
        if (isOpen) {
          event.preventDefault();
          if (activeOption) selectOption(activeOption);
        }
        break;
      case "Escape":
        if (isOpen) {
          event.preventDefault();
          setQuery(null);
          setIsOpen(false);
          setActiveIndex(-1);
        }
        break;
      case "Tab":
        setQuery(null);
        setIsOpen(false);
        setActiveIndex(-1);
        break;
    }
  }

  const inputValue = query ?? (multiple ? "" : selectedOption?.label ?? "");

  return (
    <div>
      {label !== undefined && label !== null && (
        <label
          className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
          htmlFor={inputId}
        >
          {label}
        </label>
      )}
      <div className="relative">
        <input
          {...inputProps}
          ref={setInputRef}
          id={inputId}
          role="combobox"
          aria-autocomplete="list"
          aria-controls={listboxId}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-required={required || undefined}
          aria-activedescendant={
            isOpen && activeOption
              ? `${listboxId}-option-${activeIndex}`
              : undefined
          }
          autoComplete={autoComplete ?? "off"}
          className={`${inputStyles} ${className}`}
          disabled={disabled}
          form={form}
          placeholder={placeholder}
          required={required && !multiple}
          value={inputValue}
          data-form-name={name}
          data-form-multiple={multiple ? "true" : undefined}
          onBlur={(event) => {
            onBlur?.(event);
            setQuery(null);
            setIsOpen(false);
            setActiveIndex(-1);
          }}
          onChange={(event) => {
            const nextQuery = event.currentTarget.value;
            const normalizedQuery = nextQuery.trim().toLowerCase();
            const firstMatch = options.findIndex(
              (option) =>
                !option.disabled &&
                option.label.toLowerCase().includes(normalizedQuery),
            );
            setQuery(nextQuery);
            setIsOpen(true);
            setActiveIndex(firstMatch);
          }}
          onClick={(event) => {
            onClick?.(event);
            if (!event.defaultPrevented) openOptions();
          }}
          onFocus={onFocus}
          onKeyDown={handleKeyDown}
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-slate-500 dark:text-slate-400"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="m6 9 6 6 6-6"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.75"
          />
        </svg>
        <div
          className={listboxStyles}
          hidden={!isOpen}
          onScroll={handleListScroll}
        >
          <div
            id={listboxId}
            role="listbox"
            aria-label="Suggestions"
            aria-busy={loading || undefined}
            aria-multiselectable={multiple || undefined}
          >
            {filteredOptions.map((option, index) => (
              <div
                key={option.value}
                id={`${listboxId}-option-${index}`}
                role="option"
                aria-selected={selectedValues.includes(option.value)}
                aria-disabled={option.disabled || undefined}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded px-3 py-2 text-sm ${
                  option.disabled
                    ? "cursor-not-allowed text-slate-400 dark:text-slate-500"
                    : index === activeIndex
                      ? "bg-slate-100 text-slate-950 dark:bg-slate-700 dark:text-slate-50"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                }`}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => {
                  if (!option.disabled) setActiveIndex(index);
                }}
                onClick={() => selectOption(option)}
              >
                <span>{option.label}</span>
                {selectedValues.includes(option.value) && (
                  <svg
                    aria-hidden="true"
                    className="size-4 shrink-0 text-slate-700 dark:text-slate-200"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="m5 12 4 4L19 6"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                )}
              </div>
            ))}
          </div>
          {filteredOptions.length === 0 && !loading && (
            <div className="px-3 py-2 text-sm text-slate-500 dark:text-slate-400" role="status">
              {emptyMessage}
            </div>
          )}
          {loading && (
            <div
              className="px-3 py-2 text-sm text-slate-500 dark:text-slate-400"
              role="status"
              aria-live="polite"
            >
              {loadingMessage}
            </div>
          )}
        </div>
      </div>
      {selectedOptions.length > 0 && (
        <div
          className="mt-2 flex flex-wrap gap-2"
          role="group"
          aria-label="Selected values"
        >
          {selectedOptions.map((option) => (
            <span
              key={option.value}
              className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {option.label}
              <button
                type="button"
                className="ml-1 rounded-full px-1 text-slate-500 hover:bg-slate-200 hover:text-slate-950 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-50"
                aria-label={`Remove ${option.label}`}
                onClick={() => removeSelection(option.value)}
              >
                <span aria-hidden="true">x</span>
              </button>
            </span>
          ))}
        </div>
      )}
      {name && multiple
        ? selectedValues.map((selected) => (
            <input
              key={selected}
              type="hidden"
              name={name}
              value={selected}
              form={form}
            />
          ))
        : name && (
        <input
          type="hidden"
          name={name}
          value={selectedValues[0] ?? ""}
          form={form}
        />
        )}
    </div>
  );
}
