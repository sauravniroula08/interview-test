import { useState, useEffect } from 'react'

function Dashboard() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingUser, setEditingUser] = useState(null)

  const [newUser, setNewUser] = useState(null)

  useEffect(() => {
    fetch('https://fakestoreapi.com/users')
      .then(res => res.json())
      .then(data => { setUsers(data); setLoading(false) })
      .catch(err => { console.log(err); setLoading(false) })
  }, [])

  const handleDelete = (id) => {
    if (window.confirm('Delete this user?')) {
      setUsers(users.filter(u => u.id !== id))
    }
  }

  const handleEdit = (user) => {
    setEditingUser({
      id: user.id,
      firstname: user.name.firstname,
      lastname: user.name.lastname,
      email: user.email,
      username: user.username,
      phone: user.phone
    })
  }

  const handleSave = (e) => {
    e.preventDefault()
    setUsers(users.map(u => {
      if (u.id === editingUser.id) {
        return { ...u, email: editingUser.email, username: editingUser.username, phone: editingUser.phone, name: { firstname: editingUser.firstname, lastname: editingUser.lastname } }
      }
      return u
    }))
    setEditingUser(null)
  }

  const handleAddSubmit = (e) => {
    e.preventDefault()
    const addedUser = {
      id: Date.now(),
      email: newUser.email,
      username: newUser.username,
      phone: newUser.phone,
      name: { firstname: newUser.firstname, lastname: newUser.lastname }
    }
    setUsers([...users, addedUser])
    setNewUser(null)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Dashboard</h2>
        <button className="btn btn-success" onClick={() => setNewUser({ firstname: '', lastname: '', email: '', username: '', phone: '' })}>
          + Add User
        </button>
      </div>

      {newUser && (
        <div className="edit-form-box" style={{ borderColor: '#48bb78' }}>
          <h3>Add New User</h3>
          <form onSubmit={handleAddSubmit}>
            <div className="form-group">
              <label className="form-label">First Name:</label>
              <input type="text" className="form-input" value={newUser.firstname} onChange={(e) => setNewUser({ ...newUser, firstname: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name:</label>
              <input type="text" className="form-input" value={newUser.lastname} onChange={(e) => setNewUser({ ...newUser, lastname: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Email:</label>
              <input type="email" className="form-input" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Username:</label>
              <input type="text" className="form-input" value={newUser.username} onChange={(e) => setNewUser({ ...newUser, username: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Phone:</label>
              <input type="text" className="form-input" value={newUser.phone} onChange={(e) => setNewUser({ ...newUser, phone: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-success" style={{ marginRight: 10 }}>Add</button>
            <button type="button" className="btn btn-secondary" onClick={() => setNewUser(null)}>Cancel</button>
          </form>
        </div>
      )}

      {editingUser && (
        <div className="edit-form-box">
          <h3>Edit User (ID: {editingUser.id})</h3>
          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">First Name:</label>
              <input type="text" className="form-input" value={editingUser.firstname} onChange={(e) => setEditingUser({ ...editingUser, firstname: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Last Name:</label>
              <input type="text" className="form-input" value={editingUser.lastname} onChange={(e) => setEditingUser({ ...editingUser, lastname: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Email:</label>
              <input type="email" className="form-input" value={editingUser.email} onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Username:</label>
              <input type="text" className="form-input" value={editingUser.username} onChange={(e) => setEditingUser({ ...editingUser, username: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Phone:</label>
              <input type="text" className="form-input" value={editingUser.phone} onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-success" style={{ marginRight: 10 }}>Save</button>
            <button type="button" className="btn btn-secondary" onClick={() => setEditingUser(null)}>Cancel</button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="loading-text">Loading Users...</div>
      ) : (
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Username</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td style={{ textTransform: 'capitalize' }}>{user.name.firstname} {user.name.lastname}</td>
                <td>{user.email}</td>
                <td>{user.username}</td>
                <td>{user.phone}</td>
                <td>
                  <button className="btn btn-primary" style={{ marginRight: 5, padding: '5px 10px' }} onClick={() => handleEdit(user)}>Edit</button>
                  <button className="btn btn-danger" style={{ padding: '5px 10px' }} onClick={() => handleDelete(user.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default Dashboard
