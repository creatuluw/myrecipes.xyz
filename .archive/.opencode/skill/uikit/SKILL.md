---
name: uikit
description: Generate production-ready UI components using UIKit, the lightweight and modular front-end framework. Provides access to 70+ pre-built components, complete framework features, and comprehensive styling utilities for building fast and powerful web interfaces.
license: MIT
compatibility:
  - opencode
  - anthropic
metadata:
  audience: ui-engineers
  version: "1.0.0"
  category: design-system
  documentation_url: https://getuikit.com/docs
  npm: https://www.npmjs.com/package/uikit
---

# UIKit Skill

Generate production-ready, accessible, and responsive UI components using UIKit - a lightweight and modular front-end framework for developing fast and powerful web interfaces. This skill provides comprehensive access to 70+ pre-built components, framework features, and best practices for building consistent, beautiful interfaces.

## Overview

UIKit is a **complete front-end framework** that provides:
- **Lightweight** - Only 12.5MB minified size
- **Modular** - Use only what you need
- **70+ Pre-built Components** - Ready to use out of the box
- **Cross-browser Compatible** - Works on all modern browsers
- **Fully Styled** - Beautiful components with built-in themes
- **Accessibility** - WCAG AA compliant
- **Framework Agnostic** - Works with any JS framework or vanilla JS
- **Icon Library Included** - 200+ icons
- **Animation Engine** - Smooth, hardware-accelerated animations
- **Responsive Design** - Mobile-first approach

### UIKit vs Other Libraries

| Aspect | UIKit | daisyUI | Melt UI |
|---------|---------|----------|----------|
| **Type** | Complete Framework | Styled Library (Tailwind) | Headless (Svelte) |
| **Styling** | ✅ Pre-styled | ✅ Pre-styled | ❌ You style |
| **Components** | 70+ pre-built | 65+ pre-built | 26+ builders |
| **Customization** | ⚠️ Moderate (override classes) | ⚠️ Moderate (Tailwind utils) | ✅ Complete control |
| **Framework** | Any/None | Tailwind CSS only | Svelte 5+ |
| **Learning Curve** | Easy | Easy | Moderate (need to style) |
| **Size** | 12.5 MB | 387 KB | Small (no styles) |

## When to Use This Skill

Use this skill when you need to:
- Build **complete UI frameworks** with styled components
- Use **pre-built components** without writing CSS from scratch
- Implement **responsive layouts** quickly
- Add **animations and transitions** with minimal code
- Use **built-in icons** (200+ available)
- Create **forms** with validation states
- Build **navigation** (navbars, breadcrumbs, tabs)
- Implement **modals and dialogs** with accessibility
- Add **data display** components (tables, cards, grids)
- Work with **any JavaScript framework** or vanilla JS
- Create **cross-browser compatible** interfaces
- Use **hardware-accelerated animations**

## Installation

### Step 1: Install UIKit

```bash
# Using npm
npm install uikit

# Using yarn
yarn add uikit

# Using pnpm
pnpm add uikit

# Using bun
bun add uikit
```

### Step 2: Add to Your Project

#### Method A: Using CDN (Quick Start)

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Project</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    
    <!-- UIKit CSS -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/uikit@latest/dist/css/uikit.min.css" />
    
    <!-- UIKit JavaScript -->
    <script src="https://cdn.jsdelivr.net/npm/uikit@latest/dist/js/uikit.min.js"></script>
    
    <!-- UIKit Icons (optional) -->
    <script src="https://cdn.jsdelivr.net/npm/uikit@latest/dist/js/uikit-icons.min.js"></script>
  </head>
  <body>
    <!-- Your content here -->
  </body>
</html>
```

#### Method B: Using npm (For Build Tools)

```html
<!DOCTYPE html>
<html>
  <head>
    <title>My Project</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    
    <!-- Local UIKit CSS -->
    <link rel="stylesheet" href="css/uikit.min.css" />
    
    <!-- Local UIKit JavaScript -->
    <script src="js/uikit.min.js"></script>
    
    <!-- Local UIKit Icons -->
    <script src="js/uikit-icons.min.js"></script>
  </head>
  <body>
    <!-- Your content here -->
  </body>
</html>
```

#### Method C: With Build Tools (Webpack, Vite, etc.)

```javascript
// Vite
import 'uikit/dist/css/uikit.min.css'
import UIkit from 'uikit/dist/js/uikit.min.js'

// Webpack
import 'uikit/dist/css/uikit.min.css'
import UIkit from 'uikit'

// ES6 modules
import UIkit from 'uikit'
```

### Step 3: Configure (Optional)

Create a `uikit.config.js` for customizing themes and components:

```javascript
// uikit.config.js
export default {
  // Override default variables
  theme: {
    'global-color': '#f5f5f5',
    'global-muted-background': '#f8f9fa',
    'global-primary-background': '#1e87f0',
  },
  
  // Enable/disable components
  components: {
    // All components enabled by default
  },
  
  // Custom animations
  animation: {
    // Add custom animations
  }
}
```

## Component Categories

UIKit provides 70+ components organized into 8 main categories:

### 1. Layout & Structure (7 components)
- **container** - Responsive container with max-width
- **section** - Vertical spacing between content sections
- **grid** - Flexible grid layout for responsive content
- **column** - Column component for vertical layout
- **flex** - Flexbox layout for horizontal alignment
- **divider** - Visual separator line component
- **height/width** - Size utility components

### 2. Navigation (5 components)
- **nav** - Default navigation bar component
- **navbar** - Responsive navbar with mobile toggle
- **breadcrumb** - Breadcrumb navigation for page hierarchy
- **pagination** - Pagination component for navigating pages
- **subnav** - Sub navigation for secondary menus
- **tab** - Tab navigation component for switching content

### 3. Actions (3 components)
- **button** - Button component with various styles and sizes
- **iconButton** - Button with icon component
- **link** - Styled link component

### 4. Forms (7 components)
- **form** - Form layout and styling component
- **input** - Input field with various types and states
- **select** - Select dropdown component
- **checkbox** - Checkbox input component
- **radio** - Radio button input component
- **switcher** - Switcher component for switching between options
- **range** - Range slider input component
- **upload** - File upload with drag and drop support

### 5. Interactive Components (7 components)
- **accordion** - Collapsible accordion component
- **dropdown** - Dropdown menu component
- **modal** - Modal dialog component with overlay
- **offcanvas** - Offcanvas sidebar component
- **slider** - Content slider/carousel component
- **slideshow** - Full-width slideshow component
- **lightbox** - Image lightbox gallery component

### 6. Feedback Components (5 components)
- **alert** - Alert message component
- **notification** - Notification message component
- **placeholder** - Placeholder component for loading state
- **progress** - Progress bar component
- **spinner** - Loading spinner animation
- **toast** - Toast notification component

### 7. Data Display (4 components)
- **card** - Card component for content grouping
- **article** - Article component for blog posts
- **comment** - Comment component for discussions
- **descriptionList** - Description list component
- **table** - Table component with sorting and styles

### 8. Utility Components (20+ components)
- **icon** - Icon component from UIKit icon set
- **close** - Close button component
- **badge** - Badge component for labels
- **label** - Label component for tagging
- **overlay** - Overlay component for masking
- **scroll** - Scroll spy and scroll behavior
- **text** - Text component with truncation
- **position** - Position utility component
- **margin/padding** - Margin and padding utilities
- **cover** - Background cover component
- **video** - Video component with controls
- **gridParallax** - Parallax grid effect
- **animation** - Animation utilities
- **toggle** - Visibility toggle component
- **sticky** - Sticky position component
- **dotnav/thumbnav** - Navigation dots/thumbnails
- **sort** - Sortable component
- **leader** - Leader line component
- **marker** - Marker component for highlighting
- **print** - Print-specific styles

### 9. Advanced Components (10+ components)
- **filter** - Filter component for grid items
- **search** - Search input with autocomplete
- **formCustom** - Custom form fields and layouts
- **stickyNavbar** - Sticky navbar component
- **scrollspy** - Scroll spy for active section highlighting
- **toggleSwitcher** - Toggle switcher for multiple content
- **countDown** - Countdown timer component
- **list** - List component with icons
- **drop** - Drop zone component
- **dropbar** - Dropbar component for draggable content

## Using the UIKit Tool

The UIKit tool provides programmatic access to all UIKit components and generates ready-to-use code with various styling options.

### Available Actions

#### 1. List All Components
```javascript
// List all components
result = tool("uikit", {
  "action": "list-components"
})

// Filter by category
result = tool("uikit", {
  "action": "list-components",
  "category": "navigation"
})
```

#### 2. Get Component Details
```javascript
// Get specific component with full details
result = tool("uikit", {
  "action": "get-component",
  "component": "button"
})
```

#### 3. Generate Component Example
```javascript
// Generate component with default styling
result = tool("uikit", {
  "action": "generate",
  "component": "modal"
})
```

#### 4. Generate Styled Component
```javascript
// Generate component with variant
result = tool("uikit", {
  "action": "generate-styled",
  "component": "card",
  "variant": "primary"
})
```

#### 5. List Categories
```javascript
// List all categories and their components
result = tool("uikit", {
  "action": "list-categories"
})
```

#### 6. List Component Classes
```javascript
// Get all available classes for a component
result = tool("uikit", {
  "action": "list-classes",
  "component": "input"
})
```

#### 7. Get Example Code
```javascript
// Get complete example with documentation
result = tool("uikit", {
  "action": "get-example",
  "component": "navbar"
})
```

## Quick Reference

### Essential Components

**Button:**
```html
<!-- Default button -->
<button class="uk-button">Button</button>

<!-- Primary button -->
<button class="uk-button uk-button-primary">Primary</button>

<!-- Large button -->
<button class="uk-button uk-button-large">Large</button>

<!-- Disabled button -->
<button class="uk-button" disabled>Disabled</button>

<!-- Button with icon -->
<button class="uk-icon-button">
  <span class="uk-icon uk-icon-heart"></span>
  <span>Favorite</span>
</button>

<!-- Button group -->
<div class="uk-button-group">
  <button class="uk-button">Button 1</button>
  <button class="uk-button">Button 2</button>
</div>
```

**Modal:**
```html
<!-- Trigger button -->
<button class="uk-button uk-button-primary" uk-toggle="target: #modal-id">Open Modal</button>

<!-- Modal with overlay -->
<div id="modal-id" uk-modal>
  <div class="uk-modal-dialog uk-modal-body">
    <button class="uk-modal-close-default" type="button" uk-close></button>
    <h2 class="uk-modal-title">Modal Title</h2>
    <p>Modal content goes here...</p>
  </div>
</div>
```

**Card:**
```html
<!-- Default card -->
<div class="uk-card uk-card-default">
  <div class="uk-card-body">
    <h3 class="uk-card-title">Card Title</h3>
    <p>Card content goes here</p>
  </div>
</div>

<!-- Card with hover effect -->
<div class="uk-card uk-card-hover">
  <div class="uk-card-body">
    <h3 class="uk-card-title">Hover Card</h3>
    <p>Hover over this card</p>
  </div>
</div>

<!-- Card with badge -->
<div class="uk-card uk-card-default">
  <span class="uk-card-badge uk-badge-danger">New</span>
  <div class="uk-card-body">
    <h3 class="uk-card-title">Badge Card</h3>
  </div>
</div>
```

**Navbar:**
```html
<!-- Simple navbar -->
<nav class="uk-navbar">
  <div class="uk-navbar-left">
    <a href="#" class="uk-navbar-item uk-logo">Logo</a>
  </div>
  <div class="uk-navbar-right">
    <ul class="uk-nav">
      <li><a href="#">Home</a></li>
      <li><a href="#">About</a></li>
      <li><a href="#">Contact</a></li>
    </ul>
  </div>
</nav>

<!-- Responsive navbar with dropdown -->
<nav class="uk-navbar uk-navbar-transparent">
  <div class="uk-navbar-left">
    <a href="#" class="uk-navbar-item uk-logo">Logo</a>
  </div>
  <div class="uk-navbar-right">
    <ul class="uk-nav">
      <li><a href="#">Home</a></li>
      <li>
        <a href="#" class="uk-parent">Products</a>
        <div class="uk-navbar-dropdown">
          <ul class="uk-nav uk-navbar-dropdown-nav">
            <li><a href="#">Product 1</a></li>
            <li><a href="#">Product 2</a></li>
          </ul>
        </div>
      </li>
    </ul>
  </div>
</nav>
```

**Form:**
```html
<!-- Stacked form -->
<form class="uk-form uk-form-stacked">
  <div class="uk-margin">
    <label class="uk-form-label">Email</label>
    <input class="uk-input" type="email" placeholder="Enter email" />
  </div>
  <div class="uk-margin">
    <label class="uk-form-label">Password</label>
    <input class="uk-input" type="password" placeholder="Enter password" />
  </div>
  <button type="submit" class="uk-button uk-button-primary">Submit</button>
</form>

<!-- Horizontal form -->
<form class="uk-form uk-form-horizontal">
  <div class="uk-margin">
    <label class="uk-form-label">Name</label>
    <input class="uk-input" type="text" />
  </div>
  <button type="submit" class="uk-button uk-button-primary">Submit</button>
</form>
```

**Accordion:**
```html
<!-- Basic accordion -->
<ul uk-accordion>
  <li class="uk-open">
    <a class="uk-accordion-title">Item 1</a>
    <div class="uk-accordion-content">
      <p>Content 1 goes here...</p>
    </div>
  </li>
  <li>
    <a class="uk-accordion-title">Item 2</a>
    <div class="uk-accordion-content">
      <p>Content 2 goes here...</p>
    </div>
  </li>
</ul>

<!-- Accordion with multiple open -->
<ul uk-accordion="multiple: true">
  <!-- Items -->
</ul>
```

**Dropdown:**
```html
<!-- Hover dropdown -->
<div class="uk-inline">
  <button class="uk-button">Hover</button>
  <div uk-dropdown="mode: hover">
    <ul class="uk-nav uk-dropdown-nav">
      <li><a href="#">Item 1</a></li>
      <li><a href="#">Item 2</a></li>
    </ul>
  </div>
</div>

<!-- Click dropdown -->
<div class="uk-inline">
  <button class="uk-button">Click</button>
  <div uk-dropdown>
    <ul class="uk-nav uk-dropdown-nav">
      <li><a href="#">Item 1</a></li>
      <li><a href="#">Item 2</a></li>
    </ul>
  </div>
</div>
```

**Table:**
```html
<!-- Basic table -->
<table class="uk-table uk-table-striped uk-table-hover">
  <thead>
    <tr>
      <th>Column 1</th>
      <th>Column 2</th>
      <th>Column 3</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Row 1 Cell 1</td>
      <td>Row 1 Cell 2</td>
      <td>Row 1 Cell 3</td>
    </tr>
    <tr>
      <td>Row 2 Cell 1</td>
      <td>Row 2 Cell 2</td>
      <td>Row 2 Cell 3</td>
    </tr>
  </tbody>
</table>

<!-- Small table -->
<table class="uk-table uk-table-small">
  <!-- Table content -->
</table>
```

**Alert:**
```html
<!-- Default alert -->
<div class="uk-alert uk-alert-success">
  <a class="uk-alert-close" uk-close></a>
  <div>Success message</div>
</div>

<!-- Warning alert -->
<div class="uk-alert uk-alert-warning">
  <a class="uk-alert-close" uk-close></a>
  <div>Warning message</div>
</div>

<!-- Danger alert -->
<div class="uk-alert uk-alert-danger">
  <a class="uk-alert-close" uk-close></a>
  <div>Error message</div>
</div>
```

**Progress:**
```html
<!-- Default progress -->
<progress class="uk-progress" value="70" max="100"></progress>

<!-- Striped progress -->
<progress class="uk-progress uk-progress-striped" value="50" max="100"></progress>

<!-- Animated progress -->
<progress class="uk-progress uk-progress-striped uk-progress-animated" value="30" max="100"></progress>
```

**Grid:**
```html
<!-- Basic grid -->
<div class="uk-grid uk-grid-small uk-child-width-1-3">
  <div>Column 1</div>
  <div>Column 2</div>
  <div>Column 3</div>
</div>

<!-- Responsive grid -->
<div class="uk-grid uk-grid-match-height">
  <div class="uk-width-1-2@m">
    <div class="uk-card">
      <div class="uk-card-body">Content 1</div>
    </div>
  </div>
  <div class="uk-width-1-2@m">
    <div class="uk-card">
      <div class="uk-card-body">Content 2</div>
    </div>
  </div>
  <div class="uk-width-1-2@m">
    <div class="uk-card">
      <div class="uk-card-body">Content 3</div>
    </div>
  </div>
</div>

<!-- Divider grid -->
<div class="uk-grid uk-grid-divider uk-child-width-1-3">
  <div>Div 1</div>
  <div>Div 2</div>
  <div>Div 3</div>
</div>
```

## Component Modifiers and Variants

### Button Variants

```html
<!-- Size variants -->
<button class="uk-button uk-button-small">Small</button>
<button class="uk-button">Default</button>
<button class="uk-button uk-button-large">Large</button>

<!-- Style variants -->
<button class="uk-button uk-button-default">Default</button>
<button class="uk-button uk-button-primary">Primary</button>
<button class="uk-button uk-button-secondary">Secondary</button>
<button class="uk-button uk-button-danger">Danger</button>
<button class="uk-button uk-button-text">Text</button>
<button class="uk-button uk-button-link">Link</button>

<!-- Grouped buttons -->
<div class="uk-button-group">
  <button class="uk-button">Button 1</button>
  <button class="uk-button">Button 2</button>
  <button class="uk-button">Button 3</button>
</div>
```

### Card Variants

```html
<!-- Default card -->
<div class="uk-card uk-card-default">...</div>

<!-- Primary card -->
<div class="uk-card uk-card-primary">...</div>

<!-- Secondary card -->
<div class="uk-card uk-card-secondary">...</div>

<!-- Hover effect -->
<div class="uk-card uk-card-hover">...</div>

<!-- Small card -->
<div class="uk-card uk-card-small">...</div>

<!-- Large card -->
<div class="uk-card uk-card-large">...</div>
```

### Input Variants

```html
<!-- Sizes -->
<input class="uk-input uk-form-large" type="text" />
<input class="uk-input" type="text" />
<input class="uk-input uk-form-small" type="text" />

<!-- States -->
<input class="uk-input uk-form-danger" type="text" placeholder="Error state" />
<input class="uk-input uk-form-success" type="text" placeholder="Success state" />
<input class="uk-input uk-form-blank" type="text" placeholder="Blank style" />

<!-- Disabled -->
<input class="uk-input" type="text" disabled />
```

### Modal Variants

```html
<!-- Size variants -->
<div class="uk-modal-container uk-modal-small">...</div>
<div class="uk-modal-container uk-modal-large">...</div>
<div class="uk-modal-container uk-modal-xl">...</div>

<!-- Centered modal -->
<div class="uk-modal uk-flex-top-center">...</div>

<!-- Fullscreen modal -->
<div class="uk-modal uk-full">...</div>

<!-- Blur overlay -->
<div class="uk-modal uk-flex-top-center">
  <div class="uk-modal-dialog">
    <div class="uk-modal-backdrop uk-backdrop-blur"></div>
    <!-- Content -->
  </div>
</div>
```

## Theming and Customization

### Built-in Themes

UIKit comes with several built-in themes:

```html
<!-- Light theme (default) -->
<html data-uk-theme="light">
  <!-- Content -->
</html>

<!-- Dark theme -->
<html data-uk-theme="dark">
  <!-- Content -->
</html>

<!-- Custom theme -->
<html data-uk-theme="my-theme">
  <!-- Content -->
</html>
```

### Custom Theme Variables

```css
/* Override UIKit variables */
:root {
  --uk-inverse: #191970;
  --uk-primary: #1e87f0;
  --uk-secondary: #0ea5e9;
  --uk-success: #22c55e;
  --uk-warning: #f59e0b;
  --uk-danger: #ef4444;
  --uk-background: #f5f5f5;
  --uk-text: #374151;
  --uk-border: #e5e7eb;
  --uk-muted: #6c757d;
}

/* Component-specific overrides */
.uk-button-primary {
  background-color: #your-brand-color;
}

.uk-card-primary {
  background-color: #your-brand-color;
}
```

### Creating Custom Themes

```css
/* Create custom.css */
:root {
  --global-primary-background: #2563eb;
  --global-secondary-background: #7c3aed;
  --global-muted-background: #f3f4f6;
  --global-inverse: #ffffff;
  --global-color: #1a202c;
}

.uk-modal-dialog {
  background: var(--global-primary-background);
  color: var(--global-inverse);
}
```

## Responsive Design

UIKit uses mobile-first responsive design with breakpoints:

```html
<!-- Responsive grid -->
<div class="uk-grid uk-child-width-1-1@s uk-child-width-1-2@m uk-child-width-1-3@l">
  <div>Mobile (1 col)</div>
  <div>Tablet (2 cols)</div>
  <div>Desktop (3 cols)</div>
</div>

<!-- Responsive typography -->
<h1 class="uk-heading-large@s uk-text-center@m">Responsive heading</h1>

<!-- Responsive navbar -->
<nav class="uk-navbar uk-navbar-transparent">
  <div class="uk-navbar-left">
    <a href="#" class="uk-navbar-item uk-logo uk-visible@m">Logo</a>
  </div>
  <div class="uk-navbar-right">
    <button class="uk-button uk-hidden@m" uk-toggle="target: #mobile-menu">Menu</button>
  </div>
</nav>
<div id="mobile-menu" uk-offcanvas>
  <!-- Mobile menu content -->
</div>
```

## Animations

UIKit provides 20+ built-in animations:

```html
<!-- Fade animations -->
<div class="uk-animation-fade">Fade in</div>
<div class="uk-animation-scale-up">Scale up</div>
<div class="uk-animation-slide-left-small">Slide left</div>

<!-- Ken Burns effect -->
<div class="uk-animation-kenburns">
  <div class="uk-animation-reverse">
    <div class="uk-animation-toggle">
      <div class="uk-overlap">
        <!-- Content -->
      </div>
    </div>
  </div>
</div>

<!-- Shake animation -->
<div class="uk-animation-shake">Shake</div>

<!-- Stroke animation -->
<div class="uk-animation-stroke">Stroke</div>
```

### Animation Speed

```html
<!-- Slow animation -->
<div class="uk-animation-fade" style="animation-duration: 500ms">Slow fade</div>

<!-- Fast animation -->
<div class="uk-animation-fade" style="animation-duration: 200ms">Fast fade</div>

<!-- Normal speed (default) -->
<div class="uk-animation-fade">Normal fade</div>
```

## Icons

UIKit includes 200+ icons:

```html
<!-- Using icon class -->
<span class="uk-icon uk-icon-home"></span>
<span class="uk-icon uk-icon-user"></span>
<span class="uk-icon uk-icon-search"></span>
<span class="uk-icon uk-icon-heart"></span>
<span class="uk-icon uk-icon-close"></span>

<!-- Icon sizes -->
<span class="uk-icon-small uk-icon-home"></span>
<span class="uk-icon uk-icon-home"></span>
<span class="uk-icon-large uk-icon-home"></span>

<!-- Icon button -->
<button class="uk-icon-button">
  <span class="uk-icon uk-icon-rocket"></span>
  <span>Launch</span>
</button>

<!-- Icon ratio (aspect ratio) -->
<span class="uk-icon uk-icon-image uk-preserve"></span>
```

## Accessibility Best Practices

UIKit is built with accessibility in mind. Follow these guidelines:

### 1. Semantic HTML

```html
<!-- ✅ Good: Use semantic elements -->
<nav class="uk-nav">
  <li><a href="#">Link</a></li>
</nav>

<button class="uk-button">Button</button>

<form class="uk-form">
  <label class="uk-form-label" for="email">Email</label>
  <input id="email" class="uk-input" />
</form>

<!-- ❌ Bad: Using div for interactive elements -->
<div onclick="..." class="uk-button">Button</div>
```

### 2. ARIA Attributes

UIKit automatically adds ARIA attributes, but you can enhance:

```html
<!-- Descriptive labels -->
<button class="uk-button" aria-label="Submit form">Submit</button>

<!-- Described modals -->
<div uk-modal aria-labelledby="modal-title" aria-describedby="modal-desc">
  <h2 id="modal-title" class="uk-modal-title">Title</h2>
  <p id="modal-desc">Description</p>
</div>

<!-- Live regions -->
<div uk-alert aria-live="polite">
  Success message
</div>
```

### 3. Keyboard Navigation

UIKit components support keyboard navigation:

- **Tab** / **Shift+Tab** - Navigate focus
- **Enter** / **Space** - Activate buttons, links, toggles
- **Escape** - Close modals, dropdowns
- **Arrow Keys** - Navigate within dropdowns, tabs
- **Home/End** - Navigate to start/end of lists

### 4. Focus Management

```html
<!-- Modal automatically traps focus -->
<div uk-modal>
  <!-- Content here - focus is managed -->
</div>

<!-- Focus on modal open -->
<button onclick="UIkit.modal('#modal-id').show()">Open</button>
```

### 5. Screen Reader Support

```html
<!-- Hidden elements -->
<span class="uk-hidden" aria-hidden="true">Hidden content</span>

<!-- Skip links -->
<a href="#main-content" class="uk-skip-link">Skip to main content</a>

<!-- Announce changes -->
<div uk-alert aria-live="assertive">
  Changes saved successfully
</div>
```

## Common Patterns

### Pattern 1: Responsive Navbar with Dropdown

```html
<nav class="uk-navbar uk-navbar-transparent">
  <div class="uk-navbar-left">
    <a href="#" class="uk-navbar-item uk-logo">Logo</a>
  </div>
  <div class="uk-navbar-right">
    <ul class="uk-nav">
      <li><a href="#">Home</a></li>
      <li>
        <a href="#" class="uk-parent">Products</a>
        <div class="uk-navbar-dropdown">
          <ul class="uk-nav uk-navbar-dropdown-nav">
            <li><a href="#">Product 1</a></li>
            <li><a href="#">Product 2</a></li>
          </ul>
        </div>
      </li>
      <li><a href="#">About</a></li>
    </ul>
    <button class="uk-button uk-hidden@m" uk-toggle="target: #mobile-menu">Menu</button>
  </div>
</nav>

<div id="mobile-menu" uk-offcanvas>
  <div class="uk-offcanvas-bar">
    <ul class="uk-nav">
      <li><a href="#">Home</a></li>
      <li><a href="#">Products</a></li>
      <li><a href="#">About</a></li>
    </ul>
  </div>
</div>
```

### Pattern 2: Modal Form

```html
<button class="uk-button uk-button-primary" uk-toggle="target: #modal-form">Open Form</button>

<div id="modal-form" uk-modal>
  <div class="uk-modal-dialog uk-modal-body">
    <button class="uk-modal-close-default" type="button" uk-close></button>
    
    <h2 class="uk-modal-title">Contact Form</h2>
    
    <form class="uk-form uk-form-stacked">
      <div class="uk-margin">
        <label class="uk-form-label">Name</label>
        <input class="uk-input" type="text" placeholder="Your name" />
      </div>
      
      <div class="uk-margin">
        <label class="uk-form-label">Email</label>
        <input class="uk-input" type="email" placeholder="your@email.com" />
      </div>
      
      <div class="uk-margin">
        <label class="uk-form-label">Message</label>
        <textarea class="uk-textarea" rows="4" placeholder="Your message"></textarea>
      </div>
      
      <button type="submit" class="uk-button uk-button-primary">Send</button>
    </form>
  </div>
</div>
```

### Pattern 3: Card Grid

```html
<div class="uk-grid uk-grid-match-height uk-child-width-1-3@s uk-child-width-1-4@m">
  <div class="uk-card uk-card-default uk-card-hover">
    <div class="uk-card-media-top">
      <img src="image1.jpg" alt="Card 1" />
    </div>
    <div class="uk-card-body">
      <h3 class="uk-card-title">Card 1</h3>
      <p>Card description goes here.</p>
      <a href="#" class="uk-button uk-button-small">Learn More</a>
    </div>
  </div>
  
  <div class="uk-card uk-card-default uk-card-hover">
    <div class="uk-card-media-top">
      <img src="image2.jpg" alt="Card 2" />
    </div>
    <div class="uk-card-body">
      <h3 class="uk-card-title">Card 2</h3>
      <p>Card description goes here.</p>
      <a href="#" class="uk-button uk-button-small">Learn More</a>
    </div>
  </div>
  
  <div class="uk-card uk-card-default uk-card-hover">
    <div class="uk-card-media-top">
      <img src="image3.jpg" alt="Card 3" />
    </div>
    <div class="uk-card-body">
      <h3 class="uk-card-title">Card 3</h3>
      <p>Card description goes here.</p>
      <a href="#" class="uk-button uk-button-small">Learn More</a>
    </div>
  </div>
</div>
```

### Pattern 4: Accordion with Cards

```html
<ul uk-accordion>
  <li class="uk-open">
    <a class="uk-accordion-title">Section 1</a>
    <div class="uk-accordion-content">
      <div class="uk-grid uk-grid-small uk-child-width-1-2">
        <div class="uk-card uk-card-default">
          <div class="uk-card-body">
            <h3 class="uk-card-title">Item 1</h3>
            <p>Content 1</p>
          </div>
        </div>
        <div class="uk-card uk-card-default">
          <div class="uk-card-body">
            <h3 class="uk-card-title">Item 2</h3>
            <p>Content 2</p>
          </div>
        </div>
      </div>
    </div>
  </li>
  <li>
    <a class="uk-accordion-title">Section 2</a>
    <div class="uk-accordion-content">
      <div class="uk-grid uk-grid-small uk-child-width-1-2">
        <div class="uk-card uk-card-default">
          <div class="uk-card-body">
            <h3 class="uk-card-title">Item 3</h3>
            <p>Content 3</p>
          </div>
        </div>
        <div class="uk-card uk-card-default">
          <div class="uk-card-body">
            <h3 class="uk-card-title">Item 4</h3>
            <p>Content 4</p>
          </div>
        </div>
      </div>
    </div>
  </li>
</ul>
```

### Pattern 5: Tabbed Content

```html
<ul uk-tab>
  <li class="uk-active"><a href="#">Tab 1</a></li>
  <li><a href="#">Tab 2</a></li>
  <li><a href="#">Tab 3</a></li>
</ul>

<div class="uk-switcher">
  <div class="uk-active">
    <h2>Tab 1 Content</h2>
    <p>Content for tab 1 goes here...</p>
  </div>
  <div>
    <h2>Tab 2 Content</h2>
    <p>Content for tab 2 goes here...</p>
  </div>
  <div>
    <h2>Tab 3 Content</h2>
    <p>Content for tab 3 goes here...</p>
  </div>
</div>
```

### Pattern 6: Search with Autocomplete

```html
<form class="uk-search">
  <input class="uk-search-input" type="search" placeholder="Search..." />
</form>

<div class="uk-grid uk-child-width-1-4@s">
  <div class="uk-card uk-card-default">
    <div class="uk-card-body">
      <h3 class="uk-card-title">Result 1</h3>
      <p>Search result 1</p>
    </div>
  </div>
  <div class="uk-card uk-card-default">
    <div class="uk-card-body">
      <h3 class="uk-card-title">Result 2</h3>
      <p>Search result 2</p>
    </div>
  </div>
</div>
```

## Integration with Other Skills

### With daisyUI Skill
```javascript
// Use UIKit with daisyUI components
// UIKit for layout/framework, daisyUI for specific styled components
ukLayout = tool("uikit", {
  "action": "generate",
  "component": "navbar"
})

daisyComponent = tool("daisyui", {
  "action": "generate-component",
  "component": "button"
})
```

### With ui-engineer Skill
```javascript
// Use UIKit with Gray Design System principles
context = skill("ui-engineer")

// Generate UIKit component
ukCard = tool("uikit", {
  "action": "generate-styled",
  "component": "card",
  "variant": "primary"
})

// Apply Gray Design System spacing and colors
customizedCard = applyGrayTokens(ukCard)
```

### With openmemory Skills
```javascript
// Store UIKit patterns
skill("openmemory-store", {
  "content": "UIKit responsive navbar pattern with mobile toggle",
  "sector": "procedural"
})

// Query for similar patterns
patterns = skill("openmemory-query", {
  "query": "UIKit form validation patterns",
  "sectors": ["procedural", "semantic"]
})
```

### With PRD Skills
```javascript
// Use UIKit in PRD execution
context = skill("openmemory-context", {
  "query": "user authentication UI",
  "contextType": "prd-execute"
})

// Generate UIKit form
ukForm = tool("uikit", {
  "action": "generate-styled",
  "component": "form"
  "variant": "stacked"
})
```

## Best Practices

### DO ✅
- Use semantic HTML elements
- Follow mobile-first responsive design
- Leverage UIKit's built-in animations
- Use component modifiers for variants
- Test keyboard navigation
- Ensure proper ARIA attributes
- Use UIKit icons for consistency
- Optimize images and assets
- Test on multiple browsers
- Use built-in themes as base, customize with CSS variables
- Leverage grid and flex layouts
- Use proper form labeling
- Implement loading states with placeholders/spinners

### DON'T ❌
- Don't reinvent the wheel - use built-in components
- Don't skip accessibility testing
- Don't use div for button behavior
- Don't forget responsive breakpoints
- Don't hardcode colors - use CSS variables
- Don't inline styles when external CSS available
- Don't ignore keyboard navigation
- Don't use overly complex nesting
- Don't forget to initialize UIkit after loading
- Don't use deprecated UIKit features
- Don't mix frameworks unnecessarily

## Troubleshooting

### Components Not Working

1. Verify UIKit is loaded
2. Check that CSS and JS are included in correct order
3. Ensure no CSS conflicts
4. Check browser console for errors
5. Verify component classes are spelled correctly

### Styling Issues

1. Check CSS specificity
2. Verify theme is applied correctly
3. Check for conflicting styles
4. Use browser dev tools to inspect elements
5. Test in isolation to rule out other CSS

### Animations Not Playing

1. Verify animation classes are applied
2. Check that JavaScript is loaded
3. Test on different browsers
4. Check for CSS conflicts affecting animations
5. Verify animation duration settings

### Responsive Issues

1. Test on different screen sizes
2. Verify breakpoint classes are correct
3. Check for missing responsive classes
4. Test mobile vs desktop layouts
5. Verify navbar behavior on mobile

### Package Not Loading

1. Clear node_modules and reinstall: `rm -rf node_modules && npm install uikit`
2. Check Node.js version compatibility (Node 16+ recommended)
3. Verify package.json dependencies
4. Try using CDN version first to test
5. Check for build tool configuration issues

## Quick Prompt Templates

### Generate Component
```markdown
Generate a [component] component using UIKit:
- Component: [name]
- Variant: [variant]
- Include icons: [yes/no]
- Responsive: [yes/no]
```

### Create Layout
```markdown
Create a [layout-type] using UIKit:
- Layout type: [navbar/grid/flex]
- Components: [list components]
- Responsive: [mobile-first/desktop-first]
- Theme: [light/dark/custom]
```

### Build Form
```markdown
Create a form using UIKit:
- Fields: [list fields with types]
- Layout: [stacked/horizontal]
- Validation: [requirements]
- Submit action: [button style]
```

### Create Navigation
```markdown
Create navigation using UIKit:
- Nav type: [navbar/nav/breadcrumb]
- Items: [list items]
- Dropdowns: [list dropdowns]
- Responsive: [mobile menu required?]
```

## Examples

### Example 1: Complete Dashboard Layout

```javascript
// Generate navbar
navbar = tool("uikit", {
  "action": "generate-styled",
  "component": "navbar",
  "variant": "transparent"
})

// Generate grid
grid = tool("uikit", {
  "action": "generate-styled",
  "component": "grid",
  "variant": "divider"
})

// Assemble dashboard
dashboard = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/uikit@latest/dist/css/uikit.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/uikit@latest/dist/js/uikit.min.js"></script>
  </head>
  <body>
    ${navbar}
    
    <div class="uk-section uk-section-muted">
      <div class="uk-container">
        <h1 class="uk-heading-medium">Dashboard</h1>
        
        ${grid}
        
        <div class="uk-grid uk-child-width-1-3@s">
          <div class="uk-card uk-card-default uk-card-hover">
            <div class="uk-card-body">
              <h3 class="uk-card-title">Stat 1</h3>
              <p class="uk-text-large">1,234</p>
            </div>
          </div>
          <div class="uk-card uk-card-default uk-card-hover">
            <div class="uk-card-body">
              <h3 class="uk-card-title">Stat 2</h3>
              <p class="uk-text-large">5,678</p>
            </div>
          </div>
          <div class="uk-card uk-card-default uk-card-hover">
            <div class="uk-card-body">
              <h3 class="uk-card-title">Stat 3</h3>
              <p class="uk-text-large">9,012</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</html>
`
```

### Example 2: Product Page with Sidebar

```javascript
// Generate offcanvas
offcanvas = tool("uikit", {
  "action": "generate",
  "component": "offcanvas"
})

// Generate navbar
navbar = tool("uikit", {
  "action": "generate-styled",
  "component": "navbar"
})

// Generate grid
productGrid = tool("uikit", {
  "action": "generate-styled",
  "component": "grid",
  "variant": "match-height"
})

// Assemble product page
productPage = `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/uikit@latest/dist/css/uikit.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/uikit@latest/dist/js/uikit.min.js"></script>
  </head>
  <body>
    ${navbar}
    
    <button class="uk-button uk-button-primary uk-hidden@m" uk-toggle="target: #sidebar">
      Filter
    </button>
    
    ${offcanvas}
    
    <div class="uk-section">
      <div class="uk-container">
        <h1 class="uk-heading-xlarge">Products</h1>
        ${productGrid}
      </div>
    </div>
  </body>
</html>
`
```

### Example 3: Contact Form with Validation

```javascript
// Generate form
form = tool("uikit", {
  "action": "generate-styled",
  "component": "form",
  "variant": "stacked"
})

// Generate alert
alert = tool("uikit", {
  "action": "generate-styled",
  "component": "alert",
  "variant": "success"
})

// Assemble contact form
contactForm = `
<div class="uk-section">
  <div class="uk-container">
    <h1 class="uk-heading-xlarge">Contact Us</h1>
    
    <div class="uk-grid uk-child-width-1-2@l">
      <div class="uk-card uk-card-default">
        <div class="uk-card-body">
          <h2 class="uk-card-title">Get in Touch</h2>
          <p>Fill out the form below and we'll get back to you within 24 hours.</p>
          
          ${form}
          
          ${alert}
        </div>
      </div>
      
      <div class="uk-card uk-card-default">
        <div class="uk-card-body">
          <h2 class="uk-card-title">Contact Info</h2>
          <ul class="uk-list">
            <li><span class="uk-icon uk-icon-marker"></span> 123 Main St, Suite 100</li>
            <li><span class="uk-icon uk-icon-phone"></span> (555) 123-4567</li>
            <li><span class="uk-icon uk-icon-mail"></span> hello@example.com</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</div>
`
```

### Example 4: Login Page

```javascript
// Generate form
loginForm = tool("uikit", {
  "action": "generate-styled",
  "component": "form",
  "variant": "stacked"
})

// Generate button
button = tool("uikit", {
  "action": "generate-styled",
  "component": "button",
  "variant": "primary"
})

// Assemble login page
loginPage = `
<div class="uk-section uk-section-muted">
  <div class="uk-container uk-container-small">
    <div class="uk-flex uk-flex-middle uk-flex-center">
      <div class="uk-card uk-card-default uk-card-hover uk-width-medium@m uk-width-1-2@l">
        <div class="uk-card-body">
          <h1 class="uk-heading-xlarge">Login</h1>
          <p class="uk-text-meta">Enter your credentials to access your account.</p>
          
          ${loginForm}
          
          <div class="uk-margin-top">
            <button type="submit" class="uk-button uk-button-primary uk-width-1-1">
              ${button}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
`
```

## Validation Checklist

- [ ] UIKit is installed in package.json
- [ ] CSS is included in the project
- [ ] JavaScript is included in the project
- [ ] Component classes are spelled correctly (uk-*)
- [ ] Semantic HTML is used
- [ ] Forms have proper labels
- [ ] Keyboard navigation is tested
- [ ] Screen reader testing is done
- [ ] Responsive design is implemented
- [ ] Accessibility attributes are present
- [ ] Mobile-first approach is followed
- [ ] ARIA attributes are correct
- [ ] Focus management is verified
- [ ] Animations are tested on different browsers
- [ ] Theme customization is applied correctly
- [ ] Component works in isolation
- [ ] No console errors are present
- [ ] CSS conflicts are resolved
- [ ] Images are optimized
- [ ] Performance is acceptable (load time, animation speed)

## Getting Started

### Step 1: Choose Installation Method

```bash
# Option A: CDN (quickest)
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/uikit@latest/dist/css/uikit.min.css" />
<script src="https://cdn.jsdelivr.net/npm/uikit@latest/dist/js/uikit.min.js"></script>

# Option B: npm (for build tools)
npm install uikit

# Option C: With build tool configuration
# Configure your build tool to include UIKit
```

### Step 2: Initialize UIkit

```javascript
// After including UIKit
// UIKit is automatically initialized on DOM ready

// Access UIkit API
UIkit.component('#modal-id').show();
UIkit.notification('Hello World!');
UIkit.scroll('#section-id');
```

### Step 3: Start Building

```javascript
// Use the tool to generate components
component = tool("uikit", {
  "action": "generate",
  "component": "card"
})

// Or generate multiple components
navbar = tool("uikit", {
  "action": "generate-styled",
  "component": "navbar",
  "variant": "transparent"
})

form = tool("uikit", {
  "action": "generate-styled",
  "component": "form",
  "variant": "stacked"
})
```

## Resources

- **Official Website**: https://getuikit.com
- **Documentation**: https://getuikit.com/docs
- **NPM Package**: https://www.npmjs.com/package/uikit
- **GitHub**: https://github.com/uikit/uikit
- **Discord**: https://discord.gg/uikit
- **Twitter**: https://twitter.com/getuikit

## Related Skills

- **daisyUI**: Use for Tailwind-styled components
- **Melt UI**: Use for headless Svelte components
- **ui-engineer**: Use with Gray Design System for consistent design tokens
- **openmemory**: Store and retrieve component patterns
- **prd-create**: Create PRDs for UI development using UIKit

## Version Notes

- **Version 1.0.0**: Initial release with 70+ components
- Built for UIKit 3.25.5
- Supports all component categories (layout, navigation, forms, interactive, feedback, data display, utility, advanced)
- Includes complete documentation and examples
- CDN and npm installation support
- Responsive design patterns included
- Accessibility best practices documented
- Animation library covered

---

## Summary

UIKit is the most lightweight and modular front-end framework for developing fast and powerful web interfaces. With 70+ pre-built components, 200+ icons, built-in animations, and complete framework features, you can build production-ready interfaces in minutes.

**Key Benefits:**
- **Lightweight** - Only 12.5KB minified
- **Modular** - Use only what you need
- **Pre-built** - 70+ ready-to-use components
- **Fully Styled** - Beautiful components out of the box
- **Responsive** - Mobile-first approach
- **Accessible** - WCAG AA compliant
- **Framework Agnostic** - Works with any JS framework
- **Animation Ready** - 20+ built-in animations
- **Cross-browser** - Works on all modern browsers
- **Icon Library** - 200+ icons included

**Get Started:**
```javascript
tool("uikit", {
  "action": "list-components"
})
```

Build fast, powerful, and beautiful web interfaces with UIKit! 🚀