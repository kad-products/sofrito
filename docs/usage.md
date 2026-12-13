# Using sofrito

## Installation

```sh
npm install @kad-products/sofrito
```

Sofrito requires React 19 as a peer dependency.

## Importing

Import components by name from the package root, and import the stylesheet once at your app's entry point:

```ts
import { Button, FormInput } from '@kad-products/sofrito';
import '@kad-products/sofrito/styles.css';
```

The stylesheet import must happen once — it covers all components in the library.

## Destructuring

Form input components are grouped under the `FormInput` namespace rather than exported individually. Access them via dot notation:

```tsx
<FormInput.Text name="email" value={email} onChange={setEmail} onBlur={validate} />
<FormInput.Select options={options} value={selected} onChange={setSelected} />
```

You can also destructure from the namespace if you prefer:

```tsx
const { Text, Select } = FormInput;
```

## `use client`

Every sofrito component is marked `'use client'` at the file level. In a Next.js App Router app this means you do not need to add `'use client'` to your own component just because it renders a sofrito component — the directive is already present in the library.

If you create your own wrapper components around sofrito components and export them from a file that doesn't otherwise require client-side code, you still don't need to add `'use client'` — the boundary is established by the library itself.

## Styling

Sofrito ships a single compiled stylesheet. Import it once and all component styles are available:

```ts
import '@kad-products/sofrito/styles.css';
```

Components use scoped CSS modules internally, so there are no global class name collisions.

### Design tokens

The stylesheet bundles `@radix-ui/themes/styles.css`, which provides the full Radix color palette at `:root` and semantic tokens scoped within the `ThemeProvider` wrapper:

```css
/* Semantic — available inside ThemeProvider, respond to theme props */
--accent-1 through --accent-12   /* primary/brand color, set by accentColor prop */
--gray-1 through --gray-12       /* neutral scale, set by grayColor prop */

/* Static palette — available anywhere, full Radix color scales */
--violet-1 through --violet-12
--mauve-1 through --mauve-12
--red-1 through --red-12
--black-a1 through --black-a12
/* ...and all other Radix color scales */
```

Prefer `--accent-*` and `--gray-*` in component styles — they adapt when the theme changes. Use named scales (`--violet-*`, `--red-*`) only for colors that should not respond to theming.

## Component types

All `FormInput` components share a consistent onChange signature: the handler receives the extracted value directly, never a browser event.

### Text

```tsx
<FormInput.Text
    name="username"
    value={value}
    onChange={(value: string) => {}}
    onBlur={() => {}}
/>
```

### Textarea

```tsx
<FormInput.Textarea
    name="bio"
    value={value}
    onChange={(value: string) => {}}
    onBlur={() => {}}
/>
```

### Number

Value is always a `string` — the raw content of the input. Parse it when you need a numeric value.

```tsx
<FormInput.Number
    name="quantity"
    value={value}
    onChange={(value: string) => {}}
    onBlur={() => {}}
/>
```

### Date

Value is an ISO date string (`YYYY-MM-DD`).

```tsx
<FormInput.Date
    name="startDate"
    value={value}
    onChange={(value: string) => {}}
    onBlur={() => {}}
/>
```

### Switch

```tsx
<FormInput.Switch
    checked={checked}
    onChange={(checked: boolean) => {}}
/>
```

### Select

```tsx
<FormInput.Select
    options={[
        { value: 'a', label: 'Option A' },
        { value: 'b', label: 'Option B' },
    ]}
    value={value}
    onChange={(value: string) => {}}
/>
```

### RadioGroup

```tsx
<FormInput.RadioGroup
    label="Preferred contact"
    options={[
        { value: 'email', label: 'Email' },
        { value: 'phone', label: 'Phone' },
    ]}
    value={value}
    onChange={(value: string) => {}}
/>
```

### CheckboxGroup

```tsx
<FormInput.CheckboxGroup
    options={[
        { value: 'mon', label: 'Monday' },
        { value: 'tue', label: 'Tuesday' },
    ]}
    value={selected}
    onChange={(values: string[]) => {}}
/>
```

### StringArray

A dynamic list of text inputs where each entry maps to one string in the array.

```tsx
<FormInput.StringArray
    name="tags"
    value={tags}
    onChange={(values: string[]) => {}}
    onBlur={() => {}}
/>
```
