# Task Manager Web App 📋

A modern, fully responsive Task Manager application built with React and Vite. This project is inspired by the "Taskboard - Task Manager Dashboard" Figma template and focuses on clean UI, user-friendly functionality, and data persistence.

## 🚀 Live Demo
*   **Live URL:** [Add your Vercel/Netlify link here after deployment]
*   **GitHub Repo:** github.com/hashimaq/task-manager

## ✨ Features

### Core Features:
*   **CRUD Operations:** Add, edit, delete, and mark tasks as complete.
*   **Task Details:** Each task includes a title, description, due date, and priority (Low, Medium, High).
*   **Visual Feedback:** Completed tasks are visually distinct (struck through and faded).
*   **Filtering:** Filter tasks by All, Active, and Completed.
*   **Sorting:** Sort tasks by Due Date or Priority.
*   **Local Storage:** Tasks are saved in the browser, so they persist after a page refresh.
*   **Empty State:** A friendly message is displayed when there are no tasks.

### Bonus Features:
*   **Dark/Light Mode:** A fully functional theme toggle with local storage persistence.
*   **Search Bar:** Real-time search functionality to find tasks by title.
*   **Drag and Drop:** Reorder tasks easily using the `@dnd-kit` library.
*   **Trash System:** Deleted tasks are moved to a Trash section where they can be restored or permanently deleted.
*   **Analytics Dashboard:** A simple stats page showing total, completed, and pending tasks.

## 🛠️ Tech Stack
*   **Frontend:** React (Vite), JavaScript
*   **Styling:** Tailwind CSS (v4)
*   **Icons:** Lucide React
*   **Drag & Drop:** @dnd-kit
*   **Deployment:** Vercel / Netlify

## 📁 Folder Structure

```text
src/
│
├── components/       # Reusable UI components (Sidebar, Header, TaskItem, etc.)
├── hooks/            # Custom hooks (useLocalStorage, useTaskManager)
├── utils/            # Helper functions (filterTasks, sortTasks)
├── App.jsx           # Main application component
├── index.css         # Global styles and Tailwind configuration
└── main.jsx          # Application entry point