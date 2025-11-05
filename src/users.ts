import { User, UserPayload } from './types'

const base = '/api/users'

async function handle<T>(p: Promise<Response>): Promise<T> {
    const res = await p
    const text = await res.text()
    const data = text ? JSON.parse(text) : null
    if (!res.ok) {
        throw new Error(data?.message || data?.errors?.join(', ') || 'Request failed')
    }
    return data as T
}

export const UsersApi = {
    list: () => handle<User[]>(fetch(base)),
    get: (id: number) => handle<User>(fetch(`${base}/${id}`)),
    create: (payload: UserPayload) =>
        handle<User>(fetch(base, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })),
    update: (id: number, payload: UserPayload) =>
        handle<User>(fetch(`${base}/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })),
    remove: (id: number) => handle<void>(fetch(`${base}/${id}`, { method: 'DELETE' })),
}
