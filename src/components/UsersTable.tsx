import React from 'react'
import { User } from '../types'

type Props = {
    users: User[]
    onEdit: (user: User) => void
    onDelete: (id: number) => void
}

export default function UsersTable({ users, onEdit, onDelete }: Props) {
    return (
        <div className="card">
            <h2>Users</h2>
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th style={{ minWidth: 120 }}>Name</th>
                            <th style={{ minWidth: 200 }}>Email</th>
                            <th>Username</th>
                            <th>Phone</th>
                            <th>Website</th>
                            <th style={{ width: 140 }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>{u.username ?? '-'}</td>
                                <td>{u.phone ?? '-'}</td>
                                <td>{u.website ?? '-'}</td>
                                <td className="actions">
                                    <button onClick={() => onEdit(u)}>Edit</button>
                                    <button className="danger" onClick={() => onDelete(u.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {users.length === 0 && (
                            <tr><td colSpan={6} style={{ textAlign: 'center', opacity: .6 }}>No users</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

