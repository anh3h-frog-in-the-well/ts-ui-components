import * as react from 'react';
import { ButtonHTMLAttributes, Ref, InputHTMLAttributes, ReactNode, HTMLAttributes, FormHTMLAttributes, FormEvent, ImgHTMLAttributes } from 'react';

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "destructive";
type ButtonSize = "sm" | "md" | "lg" | "icon";
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    ref?: Ref<HTMLButtonElement>;
    variant?: ButtonVariant;
    size?: ButtonSize;
}
declare function Button({ className, children, ref, size, type, variant, ...props }: ButtonProps): react.JSX.Element;

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
    ref?: Ref<HTMLInputElement>;
};
declare function Checkbox({ className, ref, ...props }: CheckboxProps): react.JSX.Element;

interface ComboboxOption {
    value: string;
    label: string;
    disabled?: boolean;
}
interface ComboboxBaseProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "defaultValue" | "multiple" | "name" | "onChange" | "required" | "role" | "type" | "value"> {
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
type ComboboxPropsWithSelection = (ComboboxBaseProps & {
    multiple?: false;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
}) | (ComboboxBaseProps & {
    multiple: true;
    value?: readonly string[];
    defaultValue?: readonly string[];
    onValueChange?: (value: string[]) => void;
});
type ComboboxProps = ComboboxPropsWithSelection;
declare function Combobox({ autoComplete, className, defaultValue, disabled, emptyMessage, form, id, hasMore, label, loading, loadingMessage, multiple, name, onBlur, onClick, onFocus, onKeyDown, onLoadMore, onValueChange, options, placeholder, ref, required, value, ...inputProps }: ComboboxProps): react.JSX.Element;

declare function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>): react.JSX.Element;
declare function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>): react.JSX.Element;
declare function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;
declare function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>): react.JSX.Element;

type FormValue = string | boolean | File | FormDataEntryValue[];
type FormValues = Record<string, FormValue>;
type FormValidationErrors = Record<string, string>;
interface FormProps extends Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
    ref?: Ref<HTMLFormElement>;
    onSubmit?: (values: FormValues, event: FormEvent<HTMLFormElement>) => void;
    validate?: (values: FormValues) => FormValidationErrors | undefined;
}
declare function Form({ ref, children, className, onChange, onReset, onSubmit, validate, ...formProps }: FormProps): react.JSX.Element;

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
    ref?: Ref<HTMLInputElement>;
};
declare function Input({ className, ref, ...props }: InputProps): react.JSX.Element;

type IconProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
    ref?: Ref<HTMLImageElement>;
    src: string;
};
declare function Icon({ alt, ref, ...props }: IconProps): react.JSX.Element;

interface LeftNavigationSection {
    id: string;
    label: string;
}
interface LeftNavigationProps {
    sections: readonly LeftNavigationSection[];
}
declare function LeftNavigation({ sections, }: LeftNavigationProps): react.JSX.Element;

export { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Checkbox, Combobox, Form, Icon, Input, LeftNavigation };
export type { ButtonProps, ButtonSize, ButtonVariant, CheckboxProps, ComboboxBaseProps, ComboboxOption, ComboboxProps, ComboboxPropsWithSelection, FormProps, FormValidationErrors, FormValue, FormValues, IconProps, InputProps, LeftNavigationProps, LeftNavigationSection };
