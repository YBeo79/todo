import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')

  const addTodo = () => {
    const text = input.trim()
    if (!text) return
    setTodos([...todos, { id: Date.now(), text, done: false }])
    setInput('')
  }

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTodo()
  }

  const remaining = todos.filter(t => !t.done).length

  return (
    <div className="app">
      <h1>Todo 앱</h1>
      <div className="input-row">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="할 일을 입력하세요"
        />
        <button onClick={addTodo}>추가</button>
      </div>
      <ul>
        {todos.length === 0 && <li className="empty">할 일이 없습니다.</li>}
        {todos.map(t => (
          <li key={t.id} className={t.done ? 'done' : ''}>
            <span onClick={() => toggleTodo(t.id)}>{t.text}</span>
            <button className="del" onClick={() => deleteTodo(t.id)}>삭제</button>
          </li>
        ))}
      </ul>
      {todos.length > 0 && (
        <p className="count">{remaining === 0 ? '모두 완료!' : `${remaining}개 남음`}</p>
      )}
    </div>
  )
}

export default App
