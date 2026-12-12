import { type InputHTMLAttributes, type Ref } from "react";

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & {
  ref?: Ref<HTMLInputElement>;
};

const baseStyles =
  "size-4 shrink-0 rounded border border-slate-300 accent-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 dark:focus-visible:ring-slate-100 dark:focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:accent-slate-100";

export function Checkbox({ className = "", ref, ...props }: CheckboxProps) {
  return (
    <input
      ref={ref}
      type="checkbox"
      className={`${baseStyles} ${className}`}
      {...props}
    />
  );
}
