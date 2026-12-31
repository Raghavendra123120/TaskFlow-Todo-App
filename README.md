# TaskFlow — To-Do App
Responsive task manager built with semantic HTML, CSS, and vanilla JavaScript.

## Features
- Add tasks using submit button or Enter
- Complete / uncomplete and delete tasks
- Clear completed tasks
- Persistent browser storage via localStorage
- Renders user input with `textContent`, not `innerHTML`
- Responsive layout and accessible form labels

## Data persistence
The app stores tasks in one JavaScript array (`tasks`). On page load, `loadTasks()` reads the `taskflow.tasks.v1` key from localStorage and converts its text into an array with `JSON.parse()`. Whenever tasks change, `saveTasks()` serializes the array using `JSON.stringify()` and writes it via `localStorage.setItem()`. `renderTasks()` redraws the list from the state array.

## Run
Open `index.html` in a browser. Data is stored in that browser.

## Publish with GitHub Pages
Upload `index.html`, `style.css`, and `script.js` to repository root. Settings → Pages → Deploy from a branch → `main` → `/(root)`.
