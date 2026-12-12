"use client";

import {
  useState,
  type FormEvent,
  type FormHTMLAttributes,
  type Ref,
} from "react";

export type FormValue =
  | string
  | boolean
  | File
  | FormDataEntryValue[];

export type FormValues = Record<string, FormValue>;
export type FormValidationErrors = Record<string, string>;

export interface FormProps
  extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  ref?: Ref<HTMLFormElement>;
  onSubmit?: (
    values: FormValues,
    event: FormEvent<HTMLFormElement>,
  ) => void;
  validate?: (values: FormValues) => FormValidationErrors | undefined;
}

function getFormValues(form: HTMLFormElement): FormValues {
  const formData = new FormData(form);
  const fieldNames = new Set<string>();
  const multiSelectNames = new Set<string>();
  const checkboxGroups = new Map<string, HTMLInputElement[]>();

  for (const element of Array.from(form.elements)) {
    if (element instanceof HTMLInputElement) {
      const name = element.dataset.formName || element.name;
      if (name) fieldNames.add(name);
      if (element.dataset.formMultiple === "true" && name) {
        multiSelectNames.add(name);
      }

      if (element.type === "checkbox" && element.name) {
        const group = checkboxGroups.get(element.name) ?? [];
        group.push(element);
        checkboxGroups.set(element.name, group);
      }
    } else if (
      (element instanceof HTMLSelectElement ||
        element instanceof HTMLTextAreaElement) &&
      element.name
    ) {
      fieldNames.add(element.name);
    }
  }

  const values: FormValues = {};
  for (const name of fieldNames) {
    const entries = formData.getAll(name);
    if (multiSelectNames.has(name)) {
      values[name] = entries;
      continue;
    }

    const checkboxes = checkboxGroups.get(name) ?? [];
    if (checkboxes.length === 1) {
      values[name] = checkboxes[0].checked;
    } else if (checkboxes.length > 1) {
      values[name] = checkboxes
        .filter((checkbox) => checkbox.checked)
        .map((checkbox) => checkbox.value);
    } else if (entries.length === 0) {
      values[name] = "";
    } else if (entries.length === 1) {
      values[name] = entries[0];
    } else {
      values[name] = entries;
    }
  }

  return values;
}

export function Form({
  ref,
  children,
  className = "",
  onChange,
  onReset,
  onSubmit,
  validate,
  ...formProps
}: FormProps) {
  const [errors, setErrors] = useState<FormValidationErrors>({});
  const visibleErrors = Object.entries(errors).filter(([, message]) => message);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const values = getFormValues(event.currentTarget);
    const validationErrors = validate?.(values) ?? {};
    const nextErrors = Object.fromEntries(
      Object.entries(validationErrors).filter(([, message]) => message),
    );
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      event.preventDefault();
      return;
    }

    if (onSubmit || validate) event.preventDefault();
    onSubmit?.(values, event);
  }

  return (
    <form
      {...formProps}
      ref={ref}
      className={`space-y-4 ${className}`}
      onChange={(event) => {
        onChange?.(event);
        if (!event.defaultPrevented) setErrors({});
      }}
      onReset={(event) => {
        onReset?.(event);
        if (!event.defaultPrevented) setErrors({});
      }}
      onSubmit={handleSubmit}
    >
      {children}
      {visibleErrors.length > 0 && (
        <div
          className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200"
          role="alert"
          aria-live="assertive"
        >
          <ul className="list-inside list-disc space-y-1">
            {visibleErrors.map(([name, message]) => (
              <li key={name}>
                <span className="font-medium">{name}:</span> {message}
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}
