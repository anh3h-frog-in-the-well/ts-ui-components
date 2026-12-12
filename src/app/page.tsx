import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Combobox,
  Icon,
  Input,
} from "../index";
import { LazyComboboxExample } from "../example/lazy-combobox-example";
import { ThemeToggle } from "../components/theme-toggle";
import { FormExample } from "../example/form-example";
import { LeftNavigation } from "../components/left-navigation";

const showcaseSections = [
  { id: "buttons", label: "Buttons" },
  { id: "input", label: "Input" },
  { id: "combobox", label: "Combobox" },
  { id: "lazy-combobox", label: "Lazy-loaded Combobox" },
  { id: "checkbox", label: "Checkbox" },
  { id: "form", label: "Form" },
];

export default function Home() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-6 py-12">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              React + Tailwind CSS
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              TS UI Components
            </h1>
            <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              A small, typed component library. These examples use the same
              source exports that are built for the package.
            </p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <div className="mt-10 grid gap-8 md:grid-cols-[13rem_minmax(0,1fr)]">
        <LeftNavigation sections={showcaseSections} />

        <section className="grid gap-8 xl:grid-cols-1">
          <Card id="buttons" className="scroll-mt-8">
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
              <CardDescription>
                Native button props with size and visual variants.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button>Primary<Icon height={24}src="/file.svg"
                            width={24}></Icon></Button>
              <Button variant="secondary"><Icon height={24}src="/file.svg"
                            width={24}></Icon>Secondary</Button>
              <Button variant="outline"><Icon height={24}src="/file.svg"
                            width={24}></Icon>Outline</Button>
            </CardContent>
          </Card>

          <Card id="input" className="scroll-mt-8">
            <CardHeader>
              <CardTitle>Input</CardTitle>
              <CardDescription>
                A styled input that forwards its ref and native attributes.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <label
                className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                htmlFor="email"
              >
                Email address
              </label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </CardContent>
          </Card>

          <Card id="combobox" className="scroll-mt-8">
            <CardHeader>
              <CardTitle>Combobox</CardTitle>
              <CardDescription>
                Searchable combobox controls.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <Combobox
                label="Framework"
                defaultValue="react"
                options={[
                  { value: "react", label: "React" },
                  { value: "next", label: "Next.js" },
                  { value: "vite", label: "Vite" },
                ]}
              />
              <Combobox
                multiple
                label="Frameworks (Multiselect)"
                defaultValue={["react"]}
                options={[
                  { value: "react", label: "React" },
                  { value: "next", label: "Next.js" },
                  { value: "vite", label: "Vite" },
                  { value: "angular", label: "Angular" },
                  { value: "vaadin", label: "Vaadin" },
                  { value: "lit", label: "Lit Component" },
                ]}
              />
            </CardContent>
          </Card>

          <Card id="lazy-combobox" className="scroll-mt-8">
            <CardHeader>
              <CardTitle>Lazy-loaded Combobox</CardTitle>
              <CardDescription>
                Searches loaded options and fetches more from the sample API as
                you scroll.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LazyComboboxExample />
            </CardContent>
          </Card>

          <Card id="checkbox" className="scroll-mt-8">
            <CardHeader>
              <CardTitle>Checkbox</CardTitle>
              <CardDescription>
                Native checkbox.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                <Checkbox defaultChecked />
                Apple
              </label>

              <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                <Checkbox />
                Banana
              </label>
            </CardContent>
          </Card>

          <Card id="form" className="scroll-mt-8">
            <CardHeader>
              <CardTitle>Form</CardTitle>
              <CardDescription>
                Native and custom validation across inputs, checkboxes, and
                combobox selections.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FormExample />
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
