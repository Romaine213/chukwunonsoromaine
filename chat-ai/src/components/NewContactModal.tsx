import { useEffect, useState } from 'react'
import { useChatStore, type Contact } from '../store/chatStore'

export default function NewContactModal({
  open,
  onClose,
  onCreated,
  onUpdated,
  contact,
}: {
  open: boolean
  onClose: () => void
  onCreated: (id: string) => void
  onUpdated?: () => void
  contact?: Contact
}) {
  const createContact = useChatStore(s => s.createContact)
  const updateContact = useChatStore(s => s.updateContact)
  const [name, setName] = useState('')
  const [role, setRole] = useState('')
  const [personality, setPersonality] = useState('')

  useEffect(() => {
    if (open && contact) {
      setName(contact.name)
      setRole(contact.role)
      setPersonality(contact.personality)
    }
    if (open && !contact) {
      setName('')
      setRole('')
      setPersonality('')
    }
  }, [open, contact])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 sm:items-center">
      <div className="w-full max-w-md rounded-t-2xl bg-white p-4 shadow-xl dark:bg-slate-800 sm:rounded-2xl">
        <div className="mb-3 text-lg font-semibold">{contact ? 'Edit AI Contact' : 'New AI Contact'}</div>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-sm text-slate-600">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Sarah, CEO, Fitness Coach..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-emerald-400 dark:border-slate-600 dark:bg-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-600">Role</label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Girlfriend, Chief Marketing Officer, Mentor..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-emerald-400 dark:border-slate-600 dark:bg-slate-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm text-slate-600">Personality</label>
            <textarea
              value={personality}
              onChange={(e) => setPersonality(e.target.value)}
              rows={3}
              placeholder="funny, ambitious, emotional, strategic..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-emerald-400 dark:border-slate-600 dark:bg-slate-900"
            />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-end gap-2">
          <button onClick={onClose} className="rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100">
            Cancel
          </button>
          <button
            onClick={() => {
              const trimmed = name.trim()
              if (!trimmed) return
              if (contact) {
                updateContact(contact.id, { name: trimmed, role: role.trim(), personality: personality.trim() })
                onUpdated?.()
              } else {
                const created = createContact({ name: trimmed, role: role.trim(), personality: personality.trim() })
                setName('')
                setRole('')
                setPersonality('')
                onCreated(created.id)
              }
            }}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-white shadow hover:bg-emerald-700 disabled:opacity-50"
            disabled={!name.trim()}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
