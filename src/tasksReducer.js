// Central place for every change that can happen to the task list.
export const ACTIONS = {
  ADD: 'add',
  UPDATE: 'update',
  TOGGLE: 'toggle',
  DELETE: 'delete',
  CLEAR_ALL: 'clear_all',
}

export function tasksReducer(tasks, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      return [...tasks, { id: Date.now(), text: action.text, done: false }]
    case ACTIONS.UPDATE:
      return tasks.map((t) => (t.id === action.id ? { ...t, text: action.text } : t))
    case ACTIONS.TOGGLE:
      return tasks.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t))
    case ACTIONS.DELETE:
      return tasks.filter((t) => t.id !== action.id)
    case ACTIONS.CLEAR_ALL:
      return []
    default:
      return tasks
  }
}
