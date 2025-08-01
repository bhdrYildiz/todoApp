import './index.css'
import { useEffect, useState } from 'react'
import Header from './components/Header'
import TodoList from './components/TodoList'
import Footer from './components/Footer'
import type { Todo } from './types'

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  useEffect(() => {
    const stored = localStorage.getItem('todos')
    if (stored) setTodos(JSON.parse(stored))
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      done: false
    }
    setTodos([...todos, newTodo])
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter(t => !t.done))
  }

  const toggleAll = () => {
    const allDone = todos.every(t => t.done)
    setTodos(todos.map(t => ({ ...t, done: !allDone })))
  }

  const filteredTodos = todos.filter(t =>
    filter === 'all' ? true :
      filter === 'active' ? !t.done :
        t.done
  )

  return (
    <section className="todoapp">
      <Header addTodo={addTodo} />
      {todos.length > 0 && (
        <TodoList
          todos={filteredTodos}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          toggleAll={toggleAll}
          allDone={todos.every(t => t.done)}
        />
      )}
      {todos.length > 0 && (
        <Footer
          total={todos.length}
          left={todos.filter(t => !t.done).length}
          clearCompleted={clearCompleted}
          setFilter={setFilter}
          activeFilter={filter}
          hasCompleted={todos.some(t => t.done)}
        />
      )}
    </section>
  )
}

export default App
