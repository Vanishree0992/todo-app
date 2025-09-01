import { useState, useEffect, useRef } from 'react'

export default function TodoApp() {
  // Load from localStorage (fallback to empty array)
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem('todoTasks')
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })
  const [text, setText] = useState('')
  const inputRef = useRef(null)

  // Save tasks to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('todoTasks', JSON.stringify(tasks))
    } catch (e) {
      // ignore write errors
    }
  }, [tasks])

  // Add a new task
  function handleAdd(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    const newTask = { id: Date.now(), text: trimmed }
    // Prepend so newest appear on top
    setTasks(prev => [newTask, ...prev])
    setText('')
    inputRef.current?.focus()
  }

  // Delete task by id
  function handleDelete(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <section className="todo" aria-label="To-Do List App">
      <form onSubmit={handleAdd} className="add-form">
        <label htmlFor="taskInput" className="sr-only">New task</label>
        <input
          id="taskInput"
          ref={inputRef}
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Enter a new task and press Enter or click Add"
          className="input"
          autoComplete="off"
          aria-label="Task text"
        />
        <button type="submit" className="btn">Add</button>
      </form>

      <div className="summary" aria-live="polite">
        <strong>{tasks.length}</strong> {tasks.length === 1 ? 'task' : 'tasks'}
      </div>

      <ul className="list" role="list">
        {tasks.length === 0 && (
          <li className="empty">No tasks yet — add one above.</li>
        )}

        {tasks.map(task => (
          <li key={task.id} className="list-item">
            <span className="task-text">{task.text}</span>
            <button
              className="delete"
              onClick={() => handleDelete(task.id)}
              aria-label={`Delete task: ${task.text}`}
              title="Delete"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
