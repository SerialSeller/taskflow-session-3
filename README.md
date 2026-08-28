# TaskFlow — React + TypeScript Task Manager

A responsive task manager built with **React**, **TypeScript**, and modern **CSS Grid / Flexbox** for the Frontend Practical Assignment (Session 3).

---

## 🌟 Features

- **Application Header**: Brand logo, title, tagline, and responsive Dark / Light mode toggle.
- **Task Summary**: Live counters for *Total*, *Completed*, and *Remaining* tasks with dynamic progress bar.
- **Add Task Form**: Controlled input with validation (prevents empty tasks) and priority selection (Low / Medium / High).
- **Interactive Task List**:
  - Checkbox to toggle between Pending ↔ Completed (with instant summary updates).
  - Inline task editing (with Enter/Escape keyboard shortcuts).
  - Priority badges & creation tags.
  - Delete button for task removal.
- **Filters & Search**:
  - Filter tabs: **All**, **Pending**, **Completed** with count badges.
  - Real-time search bar to search tasks by keyword.
  - "Clear Completed" quick action button.
- **API Integration (`useEffect`)**:
  - Fetches initial tasks from `https://dummyjson.com/todos` on startup.
  - Animated skeleton loading state.
  - Graceful error state with a "Try Again" retry action.
  - LocalStorage persistence for user changes.
- **Design System & Responsiveness**:
  - Built with Vanilla CSS, CSS variables, and modern glassmorphism aesthetic.
  - Responsive layouts tailored for Mobile (<= 640px), Tablet (640px - 1024px), and Desktop (> 1024px).

---

## 📁 Component Hierarchy

```text
App (src/App.tsx)
│
├── Header (src/components/Header.tsx)
├── TaskSummary (src/components/TaskSummary.tsx)
├── AddTaskForm (src/components/AddTaskForm.tsx)
├── TaskFilters (src/components/TaskFilters.tsx)
└── TaskList (src/components/TaskList.tsx)
    └── TaskItem (src/components/TaskItem.tsx)
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Check Code Quality
```bash
npm run lint
```

---

## 📸 Screenshots

### Desktop

![TaskFlow desktop view](screenshots/desktop-preview.png)

### Mobile

![TaskFlow mobile view](screenshots/mobile-preview.png)

### Dark Mode

![TaskFlow dark mode](screenshots/dark-mode-preview.png)

---

## Live Demo

[Open TaskFlow on GitHub Pages](https://serialseller.github.io/taskflow-session-3/)

---

## 📄 Assignment Deliverables & Reflection

For the complete AI prompts, component analysis, and answers to the 4 reflection questions, see **[ASSIGNMENT_DELIVERABLES.md](./ASSIGNMENT_DELIVERABLES.md)**.
