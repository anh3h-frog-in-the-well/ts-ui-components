# ts-ui-components

A reusable typescript React component library styled with Tailwind CSS v4. The Next.js app in this repository is a local showcase for the same components exported by the package.

## Components

- `Button` — native button props, five visual variants, four sizes, and support for image or icon children.
- `Checkbox` — a ref-forwarding native checkbox input.
- `Combobox` — a searchable single- or multi-select dropdown with keyboard navigation, disabled options, selected-value chips, form submission, and optional scroll-triggered pagination (`hasMore`, `loading`, and `onLoadMore`).
- `Form` — a form wrapper combining native browser constraints with custom value-based validation for Input, Checkbox, and Combobox fields.
- `Input` — native input props with a forwarded ref.
- `Icon` — loads an SVG file from a URL and accepts native image props.
- `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, and `CardFooter` — composable card building blocks.

All components accept `className` for additional styling. React and React DOM are peer dependencies.

Set `multiple` on `Combobox` to use an array for `value`, `defaultValue`, and `onValueChange`. Selected values appear as removable chips below the control in both single- and multi-select modes.

The generated stylesheet supports both themes. Apply a `dark` class to an ancestor (commonly `<html className="dark">`) to enable dark colors; without it, components use the light theme. The showcase includes a theme toggle.

`Form` submits a values object to `onSubmit` and accepts a synchronous `validate(values)` callback that returns field-name/error-message pairs. Input and Checkbox use native browser validation; `Combobox required` validates that a selection exists. Multi-select Combobox values are arrays, and same-name Checkbox groups return arrays of checked values.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the showcase.
The lazy-loading example uses `GET /api/options?offset=0&limit=10` to fetch its sample option pages.

Build and check the package:

```bash
npm run build
npm pack --dry-run
npm run lint
```

Build the Next.js showcase for production with `npm run build:showcase`.

## Tests

Unit tests live in `src/tests` and run with:

```bash
npm test
```

Use `npm run test:watch` while developing tests.

## Install and use

After publishing, install the package in a React application:

```bash
npm install ts-ui-components react react-dom
```

Import the generated stylesheet once in the application's entry point (for example, the root layout or `main.tsx`):

```tsx
import "ts-ui-components/styles.css";
```

Then import components and their types:

```tsx
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  Form,
  Icon,
  Input,
} from "ts-ui-components";
import type {
  ButtonProps,
  CheckboxProps,
  ComboboxOption,
  ComboboxProps,
  FormProps,
  FormValidationErrors,
  FormValues,
  IconProps,
  InputProps,
} from "ts-ui-components";
```

Use `Icon` with a URL to an SVG file. Icons are decorative by default; provide `alt` text when the image conveys meaning.

```tsx
<Icon src="/icons/search.svg" alt="" width={20} height={20} />
```

`Button` defaults to `type="button"`. Set `type="submit"` when using it to submit a form. Place image or icon elements directly among its children; use an empty `alt` for decorative images:

```tsx
<Button>
  <img src="/icons/upload.svg" alt="" />
  Upload
</Button>
```

The package stylesheet includes only the Tailwind utilities used by the library components and does not include Tailwind's global preflight reset.

The package entry is marked as a Client Component for interactive controls such as `Combobox`. In Next.js Server Components, provide event handlers like `onValueChange` from a Client Component.

Before publishing, choose a package name available in your registry. `npm publish` runs the library build automatically.
