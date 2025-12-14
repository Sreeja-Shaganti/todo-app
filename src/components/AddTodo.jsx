import { useState } from 'react'
import './TodoComponent.css'

const AddTodo = ({ onAdd }) => {
  const [text, setText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      onAdd(text.trim())
      setText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="add-todo">
      <div className="input-group">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done? 💡"
          className="todo-input"
          maxLength={100}
          autoFocus
        />
        <button type="submit" className="add-btn">
          ➕ Add
        </button>
      </div>
      <p className="char-count">{text.length}/100</p>
    </form>
  )
}

export default AddTodo
