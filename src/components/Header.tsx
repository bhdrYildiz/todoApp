import { useState } from 'react'

type Props = {
    addTodo: (text: string) => void
}

const Header = ({ addTodo }: Props) => {
    const [text, setText] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const trimmed = text.trim()
        if (trimmed) {
            addTodo(trimmed)
            setText('')
        }
    }

    return (
        <header className="header">
            <h1>todos</h1>
            <form onSubmit={handleSubmit}>
                <input
                    className="new-todo"
                    placeholder="What needs to be done?"
                    value={text}
                    onChange={e => setText(e.target.value)}
                    autoFocus
                />
            </form>
        </header>
    )
}

export default Header
