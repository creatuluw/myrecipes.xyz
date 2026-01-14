---
name: melt
description: Generate headless, accessible UI components using Melt UI for Svelte 5 with Runes. Provides access to 26+ builders, styling integration, and comprehensive accessibility patterns for building custom, accessible interfaces.
license: MIT
compatibility:
  - opencode
  - anthropic
metadata:
  audience: ui-engineers
  version: "1.0.0"
  category: design-system
  documentation_url: https://next.melt-ui.com
  npm: https://www.npmjs.com/package/melt
---

# Melt UI Skill

Generate production-ready, headless, and accessible UI components using Melt UI - the best headless component library for Svelte 5 with Runes. This skill provides comprehensive access to 26+ component builders, styling integration patterns, and accessibility guidelines for building custom, beautiful interfaces.

## Overview

Melt UI is a **headless** component library for Svelte that provides:
- **Uncoupled builders** that can be attached to any element/component
- **Clean API** focused on simplicity and flexibility
- **TypeScript and SvelteKit support** out-of-the-box
- **Strict WAI-ARIA adherence** for accessibility
- **High emphasis** on accessibility, extensibility, quality, and consistency

Unlike styled component libraries (like daisyUI), Melt UI provides **no styling** - you get all the behavior, accessibility, and state management, while you apply your own design system.

### Headless vs Styled Libraries

**Melt UI (Headless):**
- ✅ Complete control over styling
- ✅ No opinionated design decisions
- ✅ Works with any CSS framework (Tailwind, CSS Modules, etc.)
- ✅ Accessibility logic built-in
- ✅ Full customization potential

**Styled Libraries (like daisyUI):**
- ✅ Beautiful components out of the box
- ✅ Faster to get started
- ❌ Limited customization
- ❌ May conflict with your design system

## When to Use This Skill

Use this skill when you need to:
- Build **headless UI components** with full styling control
- Implement **accessible components** following WAI-ARIA guidelines
- Create **form elements** with validation and proper labeling
- Build **interactive components** (dialogs, dropdowns, menus, tooltips)
- Integrate with your **existing design system** (Tailwind, custom CSS, etc.)
- Use **Svelte 5 Runes** syntax
- Ensure **keyboard navigation** and screen reader support
- Create **custom component patterns** without reinventing accessibility logic

## Installation

### Step 1: Install Melt UI

```bash
# Using npm
npm install melt

# Using yarn
yarn add melt

# Using pnpm
pnpm add melt

# Using bun
bun add melt
```

### Step 2: Configure Svelte (if needed)

Melt UI works out of the box with Svelte 5+ and Runes. No special configuration required, but ensure your `svelte.config.js` supports Svelte 5:

```javascript
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const config = {
  preprocess: vitePreprocess(),
  // Svelte 5+ supports Runes natively
};
```

## Component Categories

Melt UI provides 26+ builders organized into 7 categories:

### 1. Actions (5 builders)
Interactive components that trigger actions or display menus.
- **toggle** - Two-state toggle button
- **switch** - Toggle switch component
- **button** - Accessible button with loading and icon states
- **dialog** - Modal dialog with overlay and focus management
- **popover** - Popover with positioning and arrow
- **contextMenu** - Context menu triggered by right-click or keyboard
- **dropdownMenu** - Dropdown menu with keyboard navigation

### 2. Forms (10 builders)
Form components for user input and data collection.
- **textField** - Text input with validation and floating label
- **checkbox** - Checkbox input with indeterminate state
- **radioGroup** - Radio button group with accessibility
- **select** - Select dropdown with search and grouping
- **switch** - Toggle switch component
- **rangeSlider** - Range slider with min/max/step
- **slider** - Slider input with thumbs
- **dateField** - Date input with calendar picker
- **timeField** - Time input with validation
- **floatingLabel** - Floating label input pattern
- **label** - Accessible label for form controls

### 3. Data Display (3 builders)
Components for presenting information and data.
- **avatar** - User avatar with image, initials, or icon
- **linkPreview** - Rich link preview with metadata
- **accordion** - Collapsible content panels with smooth animations

### 4. Navigation (2 builders)
Components for site navigation and wayfinding.
- **menu** - Navigational menu with items and submenus
- **tabs** - Tabbed interface with lazy content
- **pagination** - Pagination controls for data sets

### 5. Feedback (2 builders)
Components for providing user feedback and system status.
- **progress** - Progress indicator for loading states
- **tooltip** - Hover tooltip with positioning

### 6. Layout (2 builders)
Components for structuring page layouts.
- **separator** - Visual separator/divider
- **scrollArea** - Customizable scrollable area

### 7. Advanced (2 builders)
Complex components combining multiple patterns.
- **combobox** - Combobox with autocomplete and filtering

## Using the Melt Tool

The Melt tool provides programmatic access to all Melt UI builders and generates ready-to-use code with styling integration.

### Available Actions

#### 1. List All Builders
```javascript
// List all builders
result = tool("melt", {
  "action": "list-builders"
})

// Filter by category
result = tool("melt", {
  "action": "list-builders",
  "category": "forms"
})
```

#### 2. Get Builder Details
```javascript
// Get specific builder with code
result = tool("melt", {
  "action": "get-builder",
  "builder": "toggle",
  "styling": "tailwind"
})
```

#### 3. Generate Builder Code
```javascript
// Generate pure builder code (no styling)
result = tool("melt", {
  "action": "generate",
  "builder": "dialog",
  "pattern": "builder"
})
```

#### 4. Generate Component with Styling
```javascript
// Generate with Tailwind styling
result = tool("melt", {
  "action": "generate-component",
  "builder": "select",
  "pattern": "builder",
  "styling": "tailwind",
  "withImports": true
})

// Generate with CSS Modules
result = tool("melt", {
  "action": "generate-component",
  "builder": "avatar",
  "pattern": "component",
  "styling": "cssModules",
  "withImports": true
})
```

#### 5. List Categories
```javascript
// List all categories and their builders
result = tool("melt", {
  "action": "list-categories"
})
```

## Code Patterns

Melt UI provides two patterns for using builders: **Builder Pattern** and **Component Pattern**.

### Builder Pattern

Use the builder pattern for maximum flexibility. You get a builder instance with parts that you spread on any element.

```html
<script lang="ts">
  import { Toggle } from "melt/builders";

  let value = $state(false);

  const toggle = new Toggle({
    value: () => value,
    onValueChange: (v) => value = v,
    disabled: $state(false)
  });
</script>

<button {...toggle.trigger}>
  {toggle.value ? "On" : "Off"}
</button>
```

**Pros:**
- Full control over which elements to use
- Can spread builder parts on custom elements
- Maximum flexibility for styling

**Cons:**
- More verbose
- Need to manage state and builder instance manually

### Component Pattern

Use the component pattern for a cleaner API. Melt provides wrapper components that manage builder instances internally.

```html
<script lang="ts">
  import { Toggle } from "melt/components";

  let value = $state(false);
</script>

<Toggle bind:value>
  {#snippet children(toggle)}
    <button {...toggle.trigger}>
      {toggle.value ? "On" : "Off"}
    </button>
  {/snippet}
</Toggle>
```

**Pros:**
- Cleaner, more concise syntax
- Supports `bind:` directive
- Automatic builder management

**Cons:**
- Less flexible
- Must use Melt's component structure

## Styling Integration

Since Melt is headless, you apply your own styling. The tool can generate code with styling templates for different approaches.

### Tailwind CSS

```html
<script lang="ts">
  import { Toggle } from "melt/builders";

  let value = $state(false);
  const toggle = new Toggle({ value: () => value, onValueChange: (v) => value = v });
</script>

<button 
  {...toggle.trigger}
  class="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md transition-colors"
>
  {toggle.value ? "On" : "Off"}
</button>
```

### CSS Modules

```html
<script lang="ts">
  import { Toggle } from "melt/builders";
  import styles from './Toggle.module.css';

  let value = $state(false);
  const toggle = new Toggle({ value: () => value, onValueChange: (v) => value = v });
</script>

<button 
  {...toggle.trigger}
  class={styles.trigger}
>
  {toggle.value ? "On" : "Off"}
</button>

<style module>
  .trigger {
    padding: 1rem;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 0.375rem;
    transition: background 0.2s;
  }
  
  .trigger:hover {
    background: #2563eb;
  }
</style>
```

### Vanilla CSS

```html
<script lang="ts">
  import { Toggle } from "melt/builders";

  let value = $state(false);
  const toggle = new Toggle({ value: () => value, onValueChange: (v) => value = v });
</script>

<button {...toggle.trigger} class="toggle-btn">
  {toggle.value ? "On" : "Off"}
</button>

<style>
  .toggle-btn {
    padding: 1rem;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 0.375rem;
    transition: background 0.2s;
  }
  
  .toggle-btn:hover {
    background: #2563eb;
  }
</style>
```

## Quick Reference

### Essential Builders

**Toggle:**
```html
<script lang="ts">
  import { Toggle } from "melt/builders";
  let value = $state(false);
  const toggle = new Toggle({ value: () => value, onValueChange: (v) => value = v });
</script>

<button {...toggle.trigger}>
  {toggle.value ? "On" : "Off"}
</button>
```

**Dialog:**
```html
<script lang="ts">
  import { Dialog } from "melt/builders";
  let open = $state(false);
  const dialog = new Dialog({ open, onOpenChange: (v) => open = v });
</script>

<button onclick={() => open = true}>Open Dialog</button>

<div {...dialog.overlay} class="fixed inset-0 bg-black/50 backdrop-blur-sm" />
<div {...dialog.content} class="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-xl">
  <h2 {...dialog.title}>Dialog Title</h2>
  <p {...dialog.description}>Dialog description goes here.</p>
  <button onclick={() => open = false}>Close</button>
</div>
```

**Select:**
```html
<script lang="ts">
  import { Select } from "melt/builders";
  let value = $state("");
  const select = new Select({ value: () => value, onValueChange: (v) => value = v });
</script>

<div {...select.root}>
  <button {...select.trigger}>
    {value || "Select an option"}
  </button>
  {#if select.open}
    <div {...select.menu}>
      <!-- Menu items -->
    </div>
  {/if}
</div>
```

**TextField:**
```html
<script lang="ts">
  import { TextField } from "melt/builders";
  let value = $state("");
  const textField = new TextField({ value: () => value, onValueChange: (v) => value = v });
</script>

<div {...textField.root}>
  <input {...textField.input} placeholder="Type something..." />
  <label {...textField.label}>Label text</label>
</div>
```

**Tabs:**
```html
<script lang="ts">
  import { Tabs } from "melt/builders";
  let value = $state("tab1");
  const tabs = new Tabs({ value: () => value, onValueChange: (v) => value = v });
</script>

<div {...tabs.root}>
  <div {...tabs.list}>
    <button {...tabs.trigger} value="tab1">Tab 1</button>
    <button {...tabs.trigger} value="tab2">Tab 2</button>
    <button {...tabs.trigger} value="tab3">Tab 3</button>
  </div>
  <div {...tabs.content} value="tab1">Content 1</div>
  <div {...tabs.content} value="tab2">Content 2</div>
  <div {...tabs.content} value="tab3">Content 3</div>
</div>
```

## Builder Parts Reference

Each builder exposes specific parts that you spread on your elements. Here's a quick reference:

### Toggle
- `trigger` - Button that toggles state

### Dialog
- `overlay` - Backdrop overlay
- `content` - Dialog content container
- `title` - Dialog title
- `description` - Dialog description
- `close` - Close button/action

### Select
- `root` - Root container
- `menu` - Dropdown menu
- `trigger` - Button that opens menu
- `item` - Menu item
- `value` - Selected value display
- `group` - Group of items
- `separator` - Visual separator

### TextField
- `root` - Root container
- `input` - Input element
- `label` - Label element

### Tabs
- `root` - Root container
- `list` - Tab buttons list
- `trigger` - Individual tab button
- `content` - Tab content panel

### Checkbox
- `root` - Root container
- `input` - Checkbox input
- `indicator` - Visual checkmark indicator

### Avatar
- `root` - Root container
- `image` - Image element
- `fallback` - Fallback text/icon

### Menu/DropdownMenu
- `menu` - Menu container
- `trigger` - Trigger button
- `item` - Menu item
- `group` - Group of items
- `separator` - Visual separator
- `checkboxItem` - Checkbox menu item

## Accessibility Best Practices

Melt UI is built with strict WAI-ARIA guidelines. Here's how to ensure accessibility:

### 1. Use Semantic HTML
```html
<!-- ✅ Good: Use semantic elements -->
<button {...button.root}>Button</button>

<!-- ❌ Bad: Using div for button behavior -->
<div onclick="..." role="button">Button</div>
```

### 2. Proper Labeling
```html
<!-- ✅ Good: Proper label association -->
<label {...textField.label} htmlFor={textField.input.id}>Email</label>
<input {...textField.input} required />

<!-- ❌ Bad: No label association -->
<input {...textField.input} />
```

### 3. Keyboard Navigation
Melt handles keyboard navigation automatically, but test:
- Tab/Shift+Tab for focus navigation
- Enter/Space for activation
- Escape for closing modals/dropdowns
- Arrow keys for navigation within menus

### 4. Focus Management
```html
<!-- Dialog automatically traps focus -->
<div {...dialog.content}>
  <!-- Content here -->
</div>

<!-- Escape closes dialog and returns focus to trigger -->
```

### 5. Screen Reader Support
Melt adds proper ARIA attributes automatically:
- `aria-expanded`, `aria-pressed`, `aria-selected`
- `aria-controls`, `aria-labelledby`, `aria-describedby`
- `role` attributes on appropriate elements

### 6. State Indicators
```html
<!-- Use data attributes for state styling -->
<div {...toggle.trigger} data-state={toggle.value ? "on" : "off"} />

<style>
  [data-state="on"] {
    /* On state styles */
  }
  
  [data-state="off"] {
    /* Off state styles */
  }
</style>
```

## Common Patterns

### Pattern 1: Controlled vs Uncontrolled
```html
<!-- Controlled: Full control over state -->
<script>
  import { Toggle } from "melt/builders";
  let value = $state(false);
  const toggle = new Toggle({ 
    value: () => value, 
    onValueChange: (v) => value = v 
  });
</script>

<!-- Uncontrolled: Melt manages internal state -->
<script>
  import { Toggle } from "melt/components";
</script>

<Toggle>
  {#snippet children(toggle)}
    <button {...toggle.trigger}>
      {toggle.value ? "On" : "Off"}
    </button>
  {/snippet}
</Toggle>
```

### Pattern 2: Combining Multiple Builders
```html
<script lang="ts">
  import { Dialog, TextField, Button } from "melt/builders";
  
  let open = $state(false);
  let email = $state("");
  
  const dialog = new Dialog({ open, onOpenChange: (v) => open = v });
  const textField = new TextField({ 
    value: () => email, 
    onValueChange: (v) => email = v 
  });
</script>

<button onclick={() => open = true}>Open</button>

<div {...dialog.overlay} class="fixed inset-0 bg-black/50" />
<div {...dialog.content} class="fixed inset-0 m-auto max-w-md bg-white p-6 rounded-lg">
  <h2 {...dialog.title}>Subscribe</h2>
  <p {...dialog.description}>Enter your email to subscribe</p>
  
  <div {...textField.root}>
    <label {...textField.label}>Email</label>
    <input {...textField.input} type="email" />
  </div>
  
  <button onclick={() => open = false}>Subscribe</button>
</div>
```

### Pattern 3: Form with Validation
```html
<script lang="ts">
  import { TextField, Checkbox, Button } from "melt/builders";
  
  let email = $state("");
  let agree = $state(false);
  let errors = $state<Record<string, string>>({});
  
  const emailField = new TextField({ 
    value: () => email, 
    onValueChange: (v) => {
      email = v;
      // Validate
      if (!v.includes('@')) {
        errors.email = "Invalid email";
      } else {
        delete errors.email;
      }
    } 
  });
  
  const checkbox = new Checkbox({ 
    value: () => agree, 
    onValueChange: (v) => agree = v 
  });
</script>

<form onsubmit|preventDefault>
  <div {...emailField.root}>
    <label {...emailField.label}>Email</label>
    <input {...emailField.input} type="email" required />
    {#if errors.email}
      <p class="error">{errors.email}</p>
    {/if}
  </div>
  
  <label class="checkbox">
    <input {...checkbox.input} />
    <span>I agree to terms</span>
  </label>
  
  <button type="submit">Submit</button>
</form>

<style>
  .error {
    color: #ef4444;
    font-size: 0.875rem;
    margin-top: 0.25rem;
  }
</style>
```

### Pattern 4: Responsive Dialog
```html
<script lang="ts">
  import { Dialog } from "melt/builders";
  
  let open = $state(false);
  const dialog = new Dialog({ 
    open, 
    onOpenChange: (v) => open = v,
    modal: true
  });
</script>

<button onclick={() => open = true}>Open</button>

<div {...dialog.overlay} class="fixed inset-0 bg-black/50 backdrop-blur-sm" />
<div 
  {...dialog.content} 
  class="fixed inset-0 m-auto max-w-md w-full bg-white p-6 rounded-lg md:rounded-xl lg:p-8"
>
  <h2 {...dialog.title} class="text-xl md:text-2xl">Responsive Dialog</h2>
  <button onclick={() => open = false}>Close</button>
</div>
```

### Pattern 5: Animated Accordion
```html
<script lang="ts">
  import { Accordion } from "melt/builders";
  
  let value = $state<string[]>([]);
  const accordion = new Accordion({ 
    value: () => value,
    onValueChange: (v) => value = v,
    multiple: true
  });
</script>

<div class="space-y-2">
  {#each items as item}
    <div {...accordion.item} value={item.id}>
      <button {...accordion.trigger}>
        {item.title}
      </button>
      <div {...accordion.content} class="overflow-hidden transition-all duration-300">
        {item.content}
      </div>
    </div>
  {/each}
</div>

<style>
  [data-state="open"] {
    max-height: 500px;
  }
  
  [data-state="closed"] {
    max-height: 0;
  }
</style>
```

## Integration with Other Skills

### With daisyUI Skill
```javascript
// Use Melt for logic, daisyUI for quick styling
context = skill("daisyui")

// Generate Melt builder
meltCode = tool("melt", {
  "action": "generate-component",
  "builder": "button",
  "styling": "tailwind"
})

// Apply daisyUI classes to builder parts
// daisyUI provides btn, btn-primary, etc.
```

### With ui-engineer Skill
```javascript
// Use Melt with Gray Design System principles
context = skill("ui-engineer")

// Generate Melt builder and apply Gray tokens
meltCode = tool("melt", {
  "action": "generate-component",
  "builder": "card",
  "styling": "tailwind"
})

// Apply Gray Design System spacing and colors
customizedCode = applyGrayTokens(meltCode)
```

### With openmemory Skills
```javascript
// Store component patterns
skill("openmemory-store", {
  "content": "Melt Dialog pattern: Use builder with overlay and content parts",
  "sector": "procedural"
})

// Query for similar patterns
patterns = skill("openmemory-query", {
  "query": "Melt form validation patterns",
  "sectors": ["procedural", "semantic"]
})
```

### With PRD Skills
```javascript
// Use Melt in PRD execution
context = skill("openmemory-context", {
  "query": "user authentication form",
  "contextType": "prd-execute"
})

// Generate form components
formComponents = tool("melt", {
  "action": "generate-component",
  "builder": "textField",
  "styling": "tailwind"
})
```

## Best Practices

### DO ✅
- Use Melt builders for accessibility logic
- Apply your own design system for styling
- Test keyboard navigation for all interactive components
- Use semantic HTML elements
- Provide proper labels for form elements
- Use data attributes for state-based styling
- Test with screen readers
- Combine multiple builders for complex patterns
- Use builder parts correctly (spread on appropriate elements)
- Validate forms with proper error handling

### DON'T ❌
- Don't forget to spread builder parts (`{...builder.trigger}`)
- Don't skip accessibility testing
- Don't use div for button behavior (use button elements)
- Don't leave form inputs unlabeled
- Don't ignore keyboard navigation
- Don't use inline styles when CSS Modules or Tailwind available
- Don't forget to handle state updates
- Don't mix control patterns (controlled vs uncontrolled) inconsistently
- Don't ignore focus management (especially for dialogs/modals)
- Don't skip testing in different browsers

## Troubleshooting

### Component Not Responding
1. Verify Melt is installed: `npm list melt`
2. Check imports are correct: `from "melt/builders"` or `from "melt/components"`
3. Ensure Svelte 5+ is being used (supports Runes)
4. Check that builder instance is created with required props

### Styling Not Applying
1. Verify builder parts are spread on elements: `{...builder.trigger}`
2. Check CSS specificity (Melt doesn't add styles)
3. Ensure data attributes are used for state styling
4. Test in isolation to rule out other CSS conflicts

### Accessibility Issues
1. Verify semantic HTML is used
2. Check that labels are properly associated
3. Test keyboard navigation (Tab, Enter, Escape, Arrow keys)
4. Test with screen reader (NVDA, JAWS, VoiceOver)
5. Check ARIA attributes are present (Melt adds these automatically)

### State Not Updating
1. Verify reactive state is using `$state()` or `$derived()`
2. Check that `onValueChange` callback updates state
3. Ensure builder value getter returns current state: `value: () => myState`
4. Check for typos in prop names

### Package Not Loading
1. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
2. Check Node.js version compatibility (Node 18+ recommended)
3. Verify package.json dependencies
4. Try updating Melt: `npm update melt`

## Quick Prompt Templates

### Generate Builder
```markdown
Generate a [builder] builder using Melt:
- Builder: [name]
- Pattern: [builder/component]
- Styling: [tailwind/css/cssModules/none]
- Features: [list features]
```

### Create Form Component
```markdown
Create a form component using Melt:
- Fields: [list fields with types]
- Validation: [requirements]
- Styling: [approach]
- Error handling: [strategy]
```

### Build Dialog
```markdown
Build a dialog using Melt:
- Purpose: [dialog purpose]
- Content: [what's inside]
- Size: [small/medium/large]
- Styling: [tailwind/css]
- Close behavior: [how to close]
```

### Create Navigation Menu
```markdown
Create a navigation menu using Melt:
- Menu type: [menu/dropdownMenu/contextMenu]
- Items: [list items]
- Styling: [approach]
- Responsive: [desktop/mobile]
```

## Examples

### Example 1: Login Form
```javascript
// Get builders
textField = tool("melt", {
  "action": "generate-component",
  "builder": "textField",
  "styling": "tailwind"
})

passwordField = tool("melt", {
  "action": "generate-component",
  "builder": "textField",
  "pattern": "builder"
})

checkbox = tool("melt", {
  "action": "generate-component",
  "builder": "checkbox",
  "styling": "tailwind"
})

button = tool("melt", {
  "action": "generate-component",
  "builder": "button",
  "variant": "primary",
  "styling": "tailwind"
})

// Assemble form
form = `
<script lang="ts">
  import { TextField, Checkbox, Button } from "melt/builders";
  
  let email = $state("");
  let password = $state("");
  let remember = $state(false);
  
  const emailField = new TextField({ 
    value: () => email, 
    onValueChange: (v) => email = v 
  });
  
  const passwordField = new TextField({ 
    value: () => password, 
    onValueChange: (v) => password = v 
  });
  
  const rememberCheckbox = new Checkbox({ 
    value: () => remember, 
    onValueChange: (v) => remember = v 
  });
</script>

<form class="max-w-md mx-auto p-6 space-y-4">
  <h1 class="text-2xl font-bold mb-6">Login</h1>
  
  <div {...emailField.root}>
    <label {...emailField.label}>Email</label>
    <input {...emailField.input} type="email" class="w-full" />
  </div>
  
  <div {...passwordField.root}>
    <label {...passwordField.label}>Password</label>
    <input {...passwordField.input} type="password" class="w-full" />
  </div>
  
  <label class="flex items-center gap-2">
    <input {...rememberCheckbox.input} />
    <span>Remember me</span>
  </label>
  
  <button type="submit" class="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded">
    Login
  </button>
</form>
`
```

### Example 2: Product Card with Select
```javascript
// Get builders
select = tool("melt", {
  "action": "generate-component",
  "builder": "select",
  "styling": "tailwind"
})

button = tool("melt", {
  "action": "generate-component",
  "builder": "button",
  "styling": "tailwind"
})

// Create product card
card = `
<script lang="ts">
  import { Select, Button } from "melt/builders";
  
  let quantity = $state("1");
  let options = ["1", "2", "3", "4", "5"];
  
  const select = new Select({ 
    value: () => quantity, 
    onValueChange: (v) => quantity = v 
  });
</script>

<div class="border rounded-lg p-6 space-y-4">
  <h2 class="text-xl font-bold">Product Name</h2>
  <p class="text-gray-600">Product description goes here.</p>
  
  <div class="flex items-center justify-between">
    <label>Quantity:</label>
    <div {...select.root}>
      <button {...select.trigger} class="border rounded px-3 py-1">
        {quantity}
      </button>
      {#if select.open}
        <div {...select.menu} class="absolute mt-1 border rounded bg-white shadow-lg">
          {#each options as option}
            <div {...select.item} value={option}>{option}</div>
          {/each}
        </div>
      {/if}
    </div>
    
    <button class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
      Add to Cart
    </button>
  </div>
</div>
`
```

### Example 3: Navigation with Dropdown
```javascript
// Get builders
dropdownMenu = tool("melt", {
  "action": "generate-component",
  "builder": "dropdownMenu",
  "styling": "tailwind"
})

tabs = tool("melt", {
  "action": "generate-component",
  "builder": "tabs",
  "styling": "tailwind"
})

// Assemble navigation
nav = `
<script lang="ts">
  import { DropdownMenu, Tabs } from "melt/builders";
  
  let activeTab = $state("home");
  
  const dropdown = new DropdownMenu({ open: $state(false) });
  const tabs = new Tabs({ 
    value: () => activeTab, 
    onValueChange: (v) => activeTab = v 
  });
</script>

<nav class="flex items-center justify-between p-4 border-b">
  <div class="font-bold text-xl">Logo</div>
  
  <div class="flex items-center gap-6">
    <div {...tabs.root}>
      <div {...tabs.list}>
        <button {...tabs.trigger} value="home">Home</button>
        <button {...tabs.trigger} value="products">Products</button>
        <button {...tabs.trigger} value="about">About</button>
      </div>
      <div {...tabs.content} value="home">Home content</div>
      <div {...tabs.content} value="products">Products content</div>
      <div {...tabs.content} value="about">About content</div>
    </div>
    
    <div {...dropdownMenu.root}>
      <button {...dropdownMenu.trigger}>Menu</button>
      {#if dropdownMenu.open}
        <div {...dropdownMenu.menu} class="absolute right-0 mt-2 border rounded bg-white shadow-lg">
          <div {...dropdownMenu.item}>Settings</div>
          <div {...dropdownMenu.item}>Logout</div>
        </div>
      {/if}
    </div>
  </div>
</nav>
`
```

### Example 4: Accessible Dialog Form
```javascript
// Get builders
dialog = tool("melt", {
  "action": "generate-component",
  "builder": "dialog",
  "styling": "tailwind"
})

textField = tool("melt", {
  "action": "generate-component",
  "builder": "textField",
  "styling": "tailwind"
})

// Create accessible dialog
accessibleDialog = `
<script lang="ts">
  import { Dialog, TextField } from "melt/builders";
  
  let open = $state(false);
  let name = $state("");
  let email = $state("");
  
  const dialog = new Dialog({ 
    open, 
    onOpenChange: (v) => open = v,
    modal: true
  });
  
  const nameField = new TextField({ 
    value: () => name, 
    onValueChange: (v) => name = v 
  });
  
  const emailField = new TextField({ 
    value: () => email, 
    onValueChange: (v) => email = v 
  });
</script>

<button onclick={() => open = true}>Open Contact Form</button>

<div {...dialog.overlay} class="fixed inset-0 bg-black/50 backdrop-blur-sm" />

<div {...dialog.content} class="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-6 rounded-lg shadow-xl max-w-md w-full" role="dialog" aria-modal="true">
  <h2 {...dialog.title} class="text-xl font-bold mb-4">Contact Us</h2>
  <p {...dialog.description} class="mb-6">Fill out the form below to get in touch.</p>
  
  <form onsubmit|preventDefault class="space-y-4">
    <div {...nameField.root}>
      <label {...nameField.label}>Name</label>
      <input {...nameField.input} required />
    </div>
    
    <div {...emailField.root}>
      <label {...emailField.label}>Email</label>
      <input {...emailField.input} type="email" required />
    </div>
    
    <div class="flex justify-end gap-2">
      <button type="button" onclick={() => open = false}>Cancel</button>
      <button type="submit">Send</button>
    </div>
  </form>
</div>
`
```

## Validation Checklist

- [ ] Melt is installed in package.json
- [ ] Svelte 5+ is being used (supports Runes)
- [ ] Builder parts are spread on elements: `{...builder.trigger}`
- [ ] Reactive state is properly initialized: `$state()`
- [ ] Value getters return current state: `value: () => myState`
- [ ] Change callbacks update state: `onValueChange: (v) => myState = v`
- [ ] Form elements have proper labels
- [ ] Buttons use semantic button elements
- [ ] Keyboard navigation is tested
- [ ] Focus management is verified (especially for dialogs)
- [ ] Screen reader testing is done
- [ ] Styling is applied correctly (CSS/Tailwind)
- [ ] Data attributes are used for state styling
- [ ] ARIA attributes are present (Melt adds these)
- [ ] Responsive design is implemented
- [ ] Error handling is in place for forms
- [ ] Component works in isolation

## Getting Started

### Step 1: Install Melt
```bash
npm install melt
```

### Step 2: Choose a Pattern
```html
<!-- Builder Pattern: Maximum flexibility -->
<script lang="ts">
  import { Toggle } from "melt/builders";
  let value = $state(false);
  const toggle = new Toggle({ 
    value: () => value, 
    onValueChange: (v) => value = v 
  });
</script>

<!-- Component Pattern: Cleaner API -->
<script lang="ts">
  import { Toggle } from "melt/components";
  let value = $state(false);
</script>

<Toggle bind:value>
  {#snippet children(toggle)}
    <button {...toggle.trigger}>
      {toggle.value ? "On" : "Off"}
    </button>
  {/snippet}
</Toggle>
```

### Step 3: Apply Your Styling
```html
<style>
  /* Your custom styles here */
  .toggle-trigger {
    padding: 1rem;
    background: #3b82f6;
    color: white;
    border-radius: 0.375rem;
  }
</style>
```

### Step 4: Start Building
```javascript
// Use the tool
result = tool("melt", {
  "action": "generate-component",
  "builder": "dialog",
  "styling": "tailwind",
  "withImports": true
})
```

## Resources

- **Official Website**: https://next.melt-ui.com
- **Documentation**: https://next.melt-ui.com/docs
- **NPM Package**: https://www.npmjs.com/package/melt
- **GitHub**: https://github.com/melt-ui/next-gen
- **Discord**: https://discord.gg/melt-ui

## Related Skills

- **daisyUI**: Use for styled components with less customization needed
- **ui-engineer**: Use with Gray Design System for consistent design tokens
- **openmemory**: Store and retrieve component patterns
- **prd-create**: Create PRDs for UI development using Melt

## Version Notes

- **Version 1.0.0**: Initial release with 26+ builders
- Built for Melt 0.44.0
- Compatible with Svelte 5+ with Runes
- Supports both builder and component patterns
- Includes Tailwind, CSS, and CSS Modules styling templates

---

## Summary

Melt UI provides the best headless component library for Svelte 5 with Runes. With 26+ accessible builders, you get complete control over styling while Melt handles all the complex accessibility logic, keyboard navigation, focus management, and state synchronization.

**Key Benefits:**
- Headless - 100% styling control
- Accessible - WAI-ARIA compliant out of the box
- Flexible - Builder and component patterns
- Type-safe - Full TypeScript support
- Svelte 5 Ready - Native Runes support
- Zero Dependencies - Lightweight and fast

**Get Started:**
```javascript
tool("melt", {
  "action": "list-builders"
})
```

Build beautiful, accessible, and fully customizable UIs with Melt! 🧡