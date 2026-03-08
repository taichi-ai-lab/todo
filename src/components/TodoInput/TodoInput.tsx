import { useState } from 'react'
import styles from './TodoInput.module.css'

interface Props {
  onAdd: (text: string) => void
}

export function TodoInput({ onAdd }: Props) {
  const [value, setValue] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onAdd(value)
    setValue('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="やることを入力してください..."
        autoFocus
      />
      <button className={styles.button} type="submit">
        追加
      </button>
    </form>
  )
}
