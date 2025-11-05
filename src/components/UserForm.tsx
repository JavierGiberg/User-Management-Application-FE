import { useEffect, useMemo, useState } from 'react'
import { User, UserPayload } from '../types'
import React from 'react'

type Props = {
    initial?: User | null
    onCancel?: () => void
    onSubmit: (payload: UserPayload) => Promise<void> | void
}

const emailRegex = /^\S+@\S+\.\S+$/

export default function UserForm({ initial, onCancel, onSubmit }: Props) {
    const [name, setName] = useState(initial?.name ?? '')
    const [email, setEmail] = useState(initial?.email ?? '')
    const [username, setUsername] = useState(initial?.username ?? '')
    const [phone, setPhone] = useState(initial?.phone ?? '')
    const [website, setWebsite] = useState(initial?.website ?? '')
    const [errors, setErrors] = useState<string[]>([])
    const isEdit = useMemo(() => !!initial, [initial])
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        setName(initial?.name ?? '')
        setEmail(initial?.email ?? '')
        setUsername(initial?.username ?? '')
        setPhone(initial?.phone ?? '')
        setWebsite(initial?.website ?? '')
        setErrors([])
    }, [initial])

    function validate(): string[] {
        const errs: string[] = []
        if (!name.trim()) errs.push('Name is required')
        if (!email.trim()) errs.push('Email is required')
        else if (!emailRegex.test(email)) errs.push('Email is invalid')
        return errs
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        const errs = validate()
        if (errs.length) return setErrors(errs)
        setSubmitting(true)
        try {
            await onSubmit({ name: name.trim(), email: email.trim(), username: username || undefined, phone: phone || undefined, website: website || undefined })
            setErrors([])
            if (!isEdit) {
                setName(''); setEmail(''); setUsername(''); setPhone(''); setWebsite('')
            }
        } catch (err: any) {
            setErrors([err?.message || 'Submit failed'])
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form className="card" onSubmit={handleSubmit}>
            <h2>{isEdit ? 'Edit user' : 'Add new user'}</h2>

            {errors.length > 0 && (
                <div className="error">
                    {errors.map((e, i) => <div key={i}>{e}</div>)}
                </div>
            )}

            <div className="grid">
                <label>
                    <span>Name *</span>
                    <input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" />
                </label>
                <label>
                    <span>Email *</span>
                    <input value={email} onChange={e => setEmail(e.target.value)} placeholder="user@example.com" />
                </label>
                <label>
                    <span>Username</span>
                    <input value={username} onChange={e => setUsername(e.target.value)} placeholder="username" />
                </label>
                <label>
                    <span>Phone</span>
                    <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="050-..." />
                </label>
                <label>
                    <span>Website</span>
                    <input value={website} onChange={e => setWebsite(e.target.value)} placeholder="site.com" />
                </label>
            </div>

            <div className="row">
                <button type="submit" disabled={submitting}>{isEdit ? 'Save' : 'Create'}</button>
                {onCancel && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
            </div>
        </form>
    )
}
