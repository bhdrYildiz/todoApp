type Props = {
    total: number
    left: number
    clearCompleted: () => void
    setFilter: (f: 'all' | 'active' | 'completed') => void
    activeFilter: 'all' | 'active' | 'completed'
    hasCompleted: boolean
}

const Footer = ({ left, clearCompleted, setFilter, activeFilter, hasCompleted }: Props) => {
    return (
        <footer className="footer">
            <span className="todo-count">
                <strong>{left}</strong> {left === 1 ? 'item' : 'items'} left
            </span>
            <ul className="filters">
                {['all', 'active', 'completed'].map(f => (
                    <li key={f}>
                        <a
                            className={activeFilter === f ? 'selected' : ''}
                            onClick={() => setFilter(f as any)}
                        >
                            {f[0].toUpperCase() + f.slice(1)}
                        </a>
                    </li>
                ))}
            </ul>
            {hasCompleted && (
                <button className="clear-completed" onClick={clearCompleted}>
                    Clear completed
                </button>
            )}
        </footer>
    )
}

export default Footer
