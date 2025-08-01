import type { Todo } from '../types'
import TodoItem from './TodoItem'

type Props = {
    todos: Todo[]
    toggleTodo: (id: number) => void
    deleteTodo: (id: number) => void
    toggleAll: () => void
    allDone: boolean
}

const TodoList = ({ todos, toggleTodo, deleteTodo, toggleAll, allDone }: Props) => {
    return (
        <section className="main">
            <input
                id="toggle-all"
                className="toggle-all"
                type="checkbox"
                checked={allDone}
                onChange={toggleAll}
            />
            <label htmlFor="toggle-all">Mark all as complete</label>
            <ul className="todo-list">
                {todos.map(todo => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        toggleTodo={toggleTodo}
                        deleteTodo={deleteTodo}
                    />
                ))}
            </ul>
        </section>
    )
}

export default TodoList
