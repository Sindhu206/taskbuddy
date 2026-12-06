import { useState } from 'react'

export default function TaskItem({ task, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)

  const save = () => {
    const value = draft.trim()
    if (value) onUpdate(task.id, value)
    else setDraft(task.text)
    setEditing(false)
  }

  const cancel = () => {
    setDraft(task.text)
    setEditing(false)
  }

  return (
    <li className={`task ${task.done ? 'is-done' : ''}`}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.text}" as done`}
      />

      {editing ? (
        <input
          className="edit-input"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') save()
            if (e.key === 'Escape') cancel()
          }}
          aria-label="Edit task"
        />
      ) : (
        <span className="task-text" onClick={() => setEditing(true)} title="Click to edit">
          {task.text}
        </span>
      )}

      <div className="task-actions">
        {editing ? (
          <>
            <button className="btn btn-small" onClick={save}>Save</button>
            <button className="btn btn-small btn-ghost" onClick={cancel}>Cancel</button>
          </>
        ) : (
          <>
            <button className="btn btn-small btn-ghost" onClick={() => setEditing(true)}>Edit</button>
            <button
              className="btn btn-small btn-ghost"
              onClick={() => onDelete(task.id)}
              aria-label={`Delete "${task.text}"`}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  )
}
