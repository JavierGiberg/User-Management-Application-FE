import { useEffect, useState } from 'react'
import { UsersApi } from '../users'
import { User, UserPayload } from '../types'

export function useUsers() {
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    async function refresh() {
        try {
            setLoading(true)
            setError(null)
            const data = await UsersApi.list()
            setUsers(data)
        } catch (e: any) {
            setError(e.message || 'Failed to load users')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { refresh() }, [])

    async function add(payload: UserPayload) {
        const created = await UsersApi.create(payload)
        setUsers(prev => [created, ...prev])
    }

    async function edit(id: number, payload: UserPayload) {
        const updated = await UsersApi.update(id, payload)
        setUsers(prev => prev.map(u => (u.id === id ? updated : u)))
    }

    async function remove(id: number) {
        await UsersApi.remove(id)
        setUsers(prev => prev.filter(u => u.id !== id))
    }

    return { users, loading, error, refresh, add, edit, remove }
}
