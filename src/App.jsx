import { useEffect, useReducer, useState } from 'react'
import TaskForm from './components/TaskForm.jsx'
import TaskItem from './components/TaskItem.jsx'
import ProgressTracker from './components/ProgressTracker.jsx'
import { ACTIONS, tasksReducer } from './tasksReducer.js'

const STORAGE_KEY = 'taskbuddy.tasks'
const FILTERS = ['All', 'Active', 'Done']

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export default function App() {
  const [tasks, dispatch] = useReducer(tasksReducer, [], loadTasks)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch {
      /* storage unavailable: tasks stay in memory only */
    }
  }, [tasks])

  const doneCount = tasks.filter((t) => t.done).length

  const visible = tasks.filter((t) =>
    filter === 'Active' ? !t.done : filter === 'Done' ? t.done : true,
  )

  return (
    <main className="app">
      <header className="app-header">
        <h1>TaskBuddy</h1>
        <p>Plan the day, tick things off.</p>
      </header>

      <ProgressTracker done={doneCount} total={tasks.length} />
      <TaskForm onAdd={(text) => dispatch({ type: ACTIONS.ADD, text })} />

      {tasks.length > 0 && (
        <div className="filters" role="group" aria-label="Filter tasks">
          {FILTERS.map((name) => (
            <button
              key={name}
              className={`filter ${filter === name ? 'is-active' : ''}`}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      {tasks.length === 0 ? (
        <p className="empty">No tasks yet. Type one above and press Add Task.</p>
      ) : visible.length === 0 ? (
        <p className="empty">No {filter.toLowerCase()} tasks.</p>
      ) : (
        <ul className="task-list">
          {visible.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={(id) => dispatch({ type: ACTIONS.TOGGLE, id })}
              onUpdate={(id, text) => dispatch({ type: ACTIONS.UPDATE, id, text })}
              onDelete={(id) => dispatch({ type: ACTIONS.DELETE, id })}
            />
          ))}
        </ul>
      )}

      {tasks.length > 0 && (
        <button className="btn btn-danger clear" onClick={() => dispatch({ type: ACTIONS.CLEAR_ALL })}>
          Clear All Tasks
        </button>
      )}
    </main>
  )
}
