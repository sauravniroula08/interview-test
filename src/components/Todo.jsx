import { useState, useEffect } from 'react'

function Todo() {
  const [todos, setTodos] = useState(() => {
    let saved = localStorage.getItem('my_todos')
    return saved ? JSON.parse(saved) : []
  })
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [editId, setEditId] = useState(null)

  useEffect(() => {
    localStorage.setItem('my_todos', JSON.stringify(todos))
  }, [todos])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim() === '') return alert('Title is required!')

    if (editId !== null) {
      setTodos(todos.map(item =>
        item.id === editId ? { ...item, title, description } : item
      ))
      setEditId(null)
    } else {
      setTodos([...todos, { id: Date.now(), title, description, isCompleted: false }])
    }
    setTitle('')
    setDescription('')
  }

  const handleDelete = (id) => {
    setTodos(todos.filter(item => item.id !== id))
  }

  const handleToggle = (id) => {
    setTodos(todos.map(item =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    ))
  }

  const handleEdit = (todo) => {
    setEditId(todo.id)
    setTitle(todo.title)
    setDescription(todo.description)
  }

  return (
    <div className="card">
      <h3 className="card-title">Todo App</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Title:</label>
          <input type="text" className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter title..." />
        </div>
        <div className="form-group">
          <label className="form-label">Description:</label>
          <textarea className="form-textarea" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Enter description..." />
        </div>
        <button type="submit" className="btn btn-primary" style={{ marginRight: 10 }}>
          {editId ? 'Update' : 'Add Task'}
        </button>
        {editId && <button type="button" className="btn btn-secondary" onClick={() => { setEditId(null); setTitle(''); setDescription('') }}>Cancel</button>}
      </form>

      <div style={{ marginTop: 20 }}>
        {todos.length === 0 && <p style={{ color: '#888' }}>No tasks yet.</p>}
        {todos.map(todo => (
          <div key={todo.id} className={todo.isCompleted ? 'todo-item completed' : 'todo-item'}>
            <div className="todo-item-title">{todo.title} {todo.isCompleted && '✓'}</div>
            <p className="todo-item-desc">{todo.description}</p>
            <div className="todo-item-buttons">
              <button className="btn btn-success" onClick={() => handleToggle(todo.id)}>
                {todo.isCompleted ? 'Undo' : 'Complete'}
              </button>
              <button className="btn btn-secondary" onClick={() => handleEdit(todo)} disabled={todo.isCompleted}>Edit</button>
              <button className="btn btn-danger" onClick={() => handleDelete(todo.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Todo
