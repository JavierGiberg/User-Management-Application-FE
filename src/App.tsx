import './App.css'
import { useState } from 'react'
import { useUsers } from './hooks/useUsers'
import UsersTable from './components/UsersTable'
import UserForm from './components/UserForm'
import type { User, UserPayload } from './types'

export default function App() {
  const { users, loading, error, add, edit, remove } = useUsers()
  const [editing, setEditing] = useState<User | null>(null)

  async function handleCreate(p: UserPayload) { await add(p) }
  async function handleUpdate(p: UserPayload) { if (editing) { await edit(editing.id, p); setEditing(null) } }

  return (
    <div className="App">
      <header className="App-header">
        <h1>User Management</h1>
      </header>

      {error && <div className="error">{error}</div>}
      {loading && <div className="loading">Loading...</div>}

      <div className="grid-2">
        <UserForm
          initial={editing}
          onCancel={() => setEditing(null)}
          onSubmit={editing ? handleUpdate : handleCreate}
        />
        <UsersTable
          users={users}
          onEdit={(u) => setEditing(u)}
          onDelete={(id) => remove(id)}
        />
      </div>
    </div>
  )
}
