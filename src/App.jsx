import TodoApp from './components/TodoApp'

export default function App() {
  return (
    <main className="app">
      <h1>To-Do List</h1>
      <p className="tagline">Add tasks, delete tasks — the list updates instantly.</p>
      <TodoApp />
      <footer className="footer"><small>Built with Vite + React</small></footer>
    </main>
  )
}
