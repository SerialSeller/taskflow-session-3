# Frontend Practical Assignment — React Task Manager: TaskFlow
**Student Submission Deliverables & Reflection Document**

---

## 1. Project Overview & Component Hierarchy

### Application Name
**TaskFlow** — *Organize your tasks. Stay productive.*

### Design Analysis Before Implementation

- **Main sections:** header, task summary, add-task form, filters/search controls, task list, and footer.
- **Component boundaries:** each section has one clear responsibility, while `App` coordinates shared data and actions.
- **Repeated elements:** task cards are rendered through one reusable `TaskItem` component rather than being written manually.
- **Layout relationships:** the summary and controls sit above the task list; Grid handles summary cards while Flexbox aligns controls and task actions.
- **Responsive behavior:** cards and controls reorganize when their content no longer fits comfortably, keeping form controls and task actions usable on tablet and mobile.

### Architecture & Component Hierarchy
```text
App (Root Component - holds tasks, filter, search, theme, loading, error states)
│
├── Header (Application title "TaskFlow", tagline, theme toggle button)
│
├── TaskSummary (Total tasks, Completed tasks, Remaining tasks, progress bar)
│
├── AddTaskForm (Controlled input for new task title, priority selector, validation, Add button)
│
├── TaskFilters (All / Pending / Completed filter tabs, search bar, Clear Completed button)
│
└── TaskList (Container handling Loading skeleton, Error state with retry, Empty states, and task mapping)
    │
    └── TaskItem (Reusable task card: checkbox toggle, title/inline edit, priority badge, delete button)
```

```mermaid
graph TD
    App[App.tsx<br/>State: tasks, filter, searchQuery, loading, error, darkMode]
    
    App --> Header[Header.tsx<br/>Props: darkMode, onToggleTheme]
    App --> TaskSummary[TaskSummary.tsx<br/>Props: total, completed, remaining]
    App --> AddTaskForm[AddTaskForm.tsx<br/>Props: onAddTask]
    App --> TaskFilters[TaskFilters.tsx<br/>Props: currentFilter, onFilterChange, searchQuery, onSearchChange, counts, onClearCompleted]
    App --> TaskList[TaskList.tsx<br/>Props: tasks, loading, error, currentFilter, searchQuery, onToggle, onDelete, onEdit, onRetry]
    
    TaskList --> TaskItem[TaskItem.tsx<br/>Props: task, onToggle, onDelete, onEdit]
```

---

## 2. Deliverables Checklist

| # | Deliverable | Location in Repository | Status |
|---|-------------|------------------------|--------|
| 1 | Complete React project source code | `src/` | Complete |
| 2 | `package.json` | [`package.json`](./package.json) | Complete |
| 3 | React + TypeScript source files | `src/App.tsx`, `src/components/*`, `src/types/*` | Complete |
| 4 | CSS design system & styles | `src/index.css`, `src/App.css` | Complete |
| 5 | Required assets & icons | `public/`, `src/assets/`, `lucide-react` | Complete |
| 6 | Desktop screenshot | `screenshots/desktop-preview.png` | Complete |
| 7 | Mobile screenshot | `screenshots/mobile-preview.png` | Complete |
| 8 | Component hierarchy diagram | Included above & in `README.md` | Complete |
| 9 | Three AI prompts used during development | Documented below in Section 3 | Complete |
| 10 | Short reflection answering the 4 questions | Documented below in Section 4 | Complete |

---

## 3. AI Prompts Used During Development

### Prompt 1 — Component Planning
**Prompt:**
> "Read the Session 3 project requirements and help me understand how to divide TaskFlow into reusable React components. Explain what each component is responsible for, which state belongs in App, and which state can stay inside a child component."
> "Do not write the implementation code."

**Outcome / Usage:**
- Divided the interface into 6 decoupled components: `Header`, `TaskSummary`, `AddTaskForm`, `TaskFilters`, `TaskList`, and `TaskItem`.
- Determined that state (`tasks`, `filter`, `searchQuery`) must be lifted to `App.tsx` so `TaskSummary`, `TaskFilters`, and `TaskList` stay in sync.

---

### Prompt 2 — Requirement Review
**Prompt:**
> "Review the TaskFlow implementation against the teacher's PDF. Check component responsibilities, props, state location, immutable updates, repeated code, TypeScript typing, useEffect, list keys, unnecessary re-renders, maintainability, loading and error states, filters, responsive layout, and deliverables. Identify problems and explain why they are problems. Do not rewrite the entire application."

**Outcome / Usage:**
- Verified that `totalTasks`, `completedTasks`, and `remainingTasks` should not be stored as separate `useState` variables, but derived directly from `tasks` to avoid out-of-sync state bugs.
- Confirmed type-only imports (`import type { ... }`) for TypeScript strict module compliance.

---

### Prompt 3 — Testing & Debugging
**Prompt:**
> "Test the completed project on desktop and mobile. Check the build and lint results, API loading, loading and error states, adding an empty and valid task, completing and returning a task to pending, deleting, filtering, summary values, searching, localStorage, dark mode, overflow, and browser errors. If a problem is found, explain the likely root cause before suggesting a solution. Update the screenshots and report any remaining problem honestly."

**Outcome / Usage:**
- Added `.trim()` validation in `AddTaskForm` and `TaskItem` to prevent tasks with only spaces.
- Implemented fallback retry action in `TaskList` for when API requests encounter network failure.

---

## 4. Student Reflection

### Q1: What did AI help me with?
> **Answer:**
> AI helped me understand the teacher's requirements, plan the components, and build much of the React, TypeScript, and CSS. I also used it to find problems, test the page, and create better desktop and mobile screenshots. My main goal was not only to receive code, but to understand how the components, state, props, API request, and responsive layout work together.

### Q2: What did I have to understand and verify myself?
> **Answer:**
> I reviewed the project requirements and inspected the result myself. I checked the component structure, API behavior, task controls, filters, search, buttons, layout, spacing, fonts, desktop view, mobile view, and whether the page overflowed or showed browser errors. I also asked for corrections when something did not look or behave correctly.

### Q3: Which AI suggestion did I reject or modify, and why?
> **Answer:**
> I modified the AI's first localStorage approach. It restored saved tasks before making the API request, which meant the teacher-required startup API call could be skipped. I changed it so the API is always requested on startup while saved user tasks can still be restored. I also replaced the original screenshots because they were too large and did not present the responsive design clearly.

### Q4: How did I decide where state should live?
> **Answer:**
> Shared state lives in `App.tsx` because several components need it. For example, changing a task must update the summary, filters, and task list together. Temporary information that only one component needs—such as the add-task input or whether one card is being edited—stays inside that child component. This gives the project one source of truth without putting every small UI detail in the root component.
