# TaskBuddy

TaskBuddy is a ReactJS task management app. Add, edit and delete tasks, mark them done, clear everything in one click, and watch a progress bar update in real time as you finish your list.

Built with React 19 and Vite. Tasks are kept in React state and saved to your browser's localStorage, so they are still there after a refresh.

## Features

- **Add tasks**: type a task and press Add Task (or Enter).
- **Edit tasks**: click a task or press Edit, change the text, then press Enter or Save. Escape cancels.
- **Delete tasks**: remove any single task with Delete.
- **Clear all tasks**: remove the whole list at once.
- **Progress tracker**: a live bar and "x of y done" count that update as you tick tasks off.
- **Responsive layout**: works on phones and desktops.

## What this project demonstrates

- Building a React app from components (`TaskForm`, `TaskItem`, `ProgressTracker`)
- State management with the `useState` and `useEffect` hooks
- Passing data and callbacks between components with props
- Persisting state to localStorage
- Controlled inputs, inline editing and conditional rendering

## Tech stack

- React 19
- Vite 6
- ESLint
- Plain CSS

## Getting started

You need Node.js 18 or newer.

```bash
git clone https://github.com/<your-username>/TaskBuddy-Project.git
cd TaskBuddy-Project
npm install
npm run dev
```

Open the address Vite prints, usually http://localhost:5173.

### Quick preview without installing anything

Open `standalone/index.html` in your browser. It is the same app in a single file that loads React from a CDN, so it needs an internet connection but no Node.js.

> The root `index.html` looks nearly empty on purpose: in a Vite + React app it is only a shell, and React builds the interface inside `<div id="root">` when you run `npm run dev`. Opening it by double-clicking will not work, because the browser cannot load `src/main.jsx` from a file.

### Other scripts

| Command | What it does |
| --- | --- |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Project structure

```
TaskBuddy-Project/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ProgressTracker.jsx
│   │   ├── TaskForm.jsx
│   │   └── TaskItem.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .github/workflows/deploy.yml
├── standalone/
│   └── index.html
├── index.html
├── package.json
└── vite.config.js
```

## How it works

`App.jsx` owns the list of tasks as state (`{ id, text, done }`) and passes add, update, toggle and delete handlers down to the child components. A `useEffect` writes the list to localStorage whenever it changes, and the initial state is read back from it on load. `ProgressTracker` receives the done and total counts and works out the percentage.

## Ideas for next steps

- Filter tasks by All, Active and Done
- Due dates and priorities
- Drag and drop to reorder
- Dark mode

## Credits

The idea and feature list follow the TaskBuddy React tutorial and the original [Priya9096/TaskBuddy-Project](https://github.com/Priya9096/TaskBuddy-Project). The code in this repository was written separately.

## License

MIT. See [LICENSE](LICENSE).
