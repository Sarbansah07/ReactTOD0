# Design Guidelines: React Todo Web App

## Design Approach
**System:** Material Design principles with modern minimalist aesthetics
**Rationale:** Todo apps prioritize clarity, efficiency, and distraction-free task management. Drawing from successful productivity tools like Todoist and Things, the design emphasizes clean hierarchy and intuitive interactions.

## Typography System

**Font Family:** 'Inter' from Google Fonts (CDN)
- Primary: Inter (weights: 400, 500, 600)

**Type Scale:**
- App Title: text-2xl, font-semibold (24px)
- Todo Item Text: text-base, font-normal (16px)
- Input Placeholder: text-sm, font-normal (14px)
- Empty State: text-lg, font-medium (18px)
- Metadata (counts, timestamps): text-xs, font-normal (12px)

## Layout System

**Spacing Primitives:** Tailwind units of 2, 4, 6, and 8
- Component padding: p-4, p-6
- Vertical spacing: space-y-2, space-y-4
- Margins: m-4, m-6, m-8

**Container Structure:**
- Max width: max-w-2xl (672px) - optimal for reading and task lists
- Centered: mx-auto
- Mobile padding: px-4
- Desktop padding: px-6

**Layout Architecture:**
- Single-column centered layout
- App header at top with title
- Input section directly below header
- Todo list section with generous spacing
- Sticky input bar option for mobile

## Component Library

### 1. App Container
- Full viewport height: min-h-screen
- Centered content wrapper: max-w-2xl mx-auto
- Top padding: pt-8 md:pt-12
- Bottom padding: pb-8

### 2. Header Section
- App title with icon (checkmark or list icon from Heroicons)
- Task counter: "X tasks remaining" in subtle text
- Spacing: mb-8

### 3. Input Component
- Full-width input field with rounded corners (rounded-lg)
- Input height: h-12
- Padding: px-4
- Placeholder text: "Add a new task..."
- Add button: Icon button (plus icon from Heroicons) OR text "Add" button
- Combined as flex container: gap-2
- Shadow on input: shadow-sm
- Focus state: ring styling (ring-2 ring-offset-2)

### 4. Todo List Container
- List wrapper: space-y-2
- Empty state when no todos:
  - Centered illustration placeholder (<!-- CUSTOM ICON: Empty inbox illustration -->)
  - Text: "No tasks yet. Add one above!"
  - Spacing: py-12 text-center

### 5. Todo Item Card
- Card structure: rounded-lg, shadow-sm
- Padding: p-4
- Flex layout: items-center gap-3
- Hover effect: subtle elevation increase (shadow-md transition)

**Todo Item Elements:**
- Checkbox: w-5 h-5 rounded (circular or square with rounded corners)
- Todo text: flex-1, truncate on overflow
- Completed state: line-through, reduced opacity (opacity-50)
- Delete button: Icon button (trash icon from Heroicons), ml-auto
- Delete hover: transition opacity

### 6. Filter/View Controls (Optional Enhancement)
- Tabs: All, Active, Completed
- Horizontal layout: flex gap-4
- Tab styling: px-4 py-2, rounded-full
- Active tab: distinct treatment
- Position: Below input, above list, mb-6

### 7. Bulk Actions Bar (Enhancement)
- "Clear completed" button
- Position: Bottom of list or floating
- Text button style: text-sm

## Icons
**Library:** Heroicons (via CDN)
**Required Icons:**
- Plus/Add icon (input button)
- Trash/Delete icon (remove todo)
- Check icon (checkbox checked state)
- List/Clipboard icon (app header)

## Accessibility
- Semantic HTML: `<main>`, `<header>`, `<ul>`, `<li>`
- Input labels: aria-label="Add new task"
- Delete buttons: aria-label="Delete task: {task name}"
- Checkbox: proper label association
- Keyboard navigation: Full tab support
- Focus indicators: Clear ring styling on all interactive elements

## Responsive Behavior

**Mobile (base):**
- Full-width components
- px-4 padding
- Larger touch targets (min-h-12 for buttons)
- Sticky input at top on scroll

**Desktop (md: and up):**
- Centered container with max-w-2xl
- px-6 padding
- Hover states enabled
- Visual spacing increases (py-6 vs py-4)

## Animation Principles
**Minimal, purposeful animations only:**
- Checkbox check animation: Quick scale bounce (scale-105 transition)
- Todo item add: Fade in from top (optional)
- Todo item remove: Fade out + slide (optional)
- All transitions: duration-200 ease-in-out

**Performance:** Use transform and opacity only for animations

## Interaction States

**Buttons:**
- Default: Clear visual affordance
- Hover: Slight opacity change (hover:opacity-80)
- Active: Subtle scale (active:scale-95)
- Disabled: opacity-50, cursor-not-allowed

**Input Field:**
- Default: border visible
- Focus: Ring indicator
- Filled: Maintain focus state until blur

**Todo Items:**
- Default: Neutral state
- Hover: Elevation increase
- Completed: Strikethrough + reduced opacity
- Deleting: Quick fade out

## Content Strategy
- Zero state messaging: Encouraging and clear
- Task persistence: Use localStorage (technical implementation)
- Placeholder text: Actionable and friendly
- Counter text: Dynamic and informative

This design creates a clean, efficient, and delightful todo app experience that feels modern and professional while maintaining simplicity.