import styles from './App.module.css'
import { TodoFilter } from './components/TodoFilter/TodoFilter'
import { TodoInput } from './components/TodoInput/TodoInput'
import { TodoList } from './components/TodoList/TodoList'
import { useTodos } from './hooks/useTodos'
import './index.css'

export function App() {
  const {
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos()

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>TODO</h1>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <TodoFilter
        filter={filter}
        setFilter={setFilter}
        activeCount={activeCount}
        completedCount={completedCount}
        onClearCompleted={clearCompleted}
      />
    </div>
  )
}
