import type { Todo } from '../types'

type Props = {
    todo: Todo
    toggleTodo: (id: number) => void
    deleteTodo: (id: number) => void
}

const TodoItem = ({ todo, toggleTodo, deleteTodo }: Props) => {
    return (
        <li className={todo.done ? 'completed' : ''}>
            <div className="view">
                <input
                    className="toggle"
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                />
                <label>{todo.text}</label>
                <button className="destroy" onClick={() => deleteTodo(todo.id)}></button>
            </div>
        </li>
    )
}

export default TodoItem
