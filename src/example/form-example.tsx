"use client";

import { useState } from "react";
import { Button } from "../components/button";
import { Checkbox } from "../components/checkbox";
import { Combobox, type ComboboxOption } from "../components/combobox";
import {
  Form,
  type FormValidationErrors,
  type FormValues,
} from "../components/form";
import { Input } from "../components/input";

const frameworkOptions: ComboboxOption[] = [
  { value: "react", label: "React" },
  { value: "next", label: "Next.js" },
  { value: "vite", label: "Vite" },
];

function validateProfile(values: FormValues): FormValidationErrors {
  const errors: FormValidationErrors = {};

  if (
    typeof values.email === "string" &&
    !values.email.endsWith("@example.com")
  ) {
    errors.email = "Use an @example.com address.";
  }
  if (values.terms !== true) {
    errors.terms = "Accept the terms before continuing.";
  }

  return errors;
}

export function FormExample() {
  const [submittedEmail, setSubmittedEmail] = useState("");

  return (
    <Form
      aria-label="Profile form"
      validate={validateProfile}
      onSubmit={(values) => {
        setSubmittedEmail(
          typeof values.email === "string" ? values.email : "",
        );
      }}
    >
      <Input
        aria-label="Email"
        name="email"
        type="email"
        placeholder="you@example.com"
        required
      />
      <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
        <Checkbox name="terms" value="accepted" />
        I accept the terms
      </label>
      <Combobox
        label="Primary framework"
        name="framework"
        options={frameworkOptions}
        required
      />
      <Combobox
        multiple
        label="Additional frameworks"
        name="additionalFrameworks"
        options={frameworkOptions}
      />
      <Button type="submit">Submit form</Button>
      {submittedEmail && (
        <p className="text-sm text-slate-600 dark:text-slate-300" role="status">
          Submitted {submittedEmail}
        </p>
      )}
    </Form>
  );
}
