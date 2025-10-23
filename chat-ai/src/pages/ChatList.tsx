import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useChatStore } from '../store/chatStore'
import NewContactModal from '../components/NewContactModal'
import { Plus, MessagesSquare } from 'lucide-react'
import ThemeToggle from '../components/ThemeToggle'
import { formatDistanceToNow } from 'date-fns'

export default function ChatList() {
  const contacts = useChatStore(s => s.contacts)
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-10 flex items-center gap-2 border-b bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
        <MessagesSquare className="h-6 w-6 text-emerald-600" />
        <h1 className="text-lg font-semibold">Chat AI</h1>
        <div className="ml-auto flex items-center gap-2 text-xs text-slate-500">
          <span className="hidden sm:inline">Mobile-first prototype</span>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {contacts.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
            <p className="text-slate-600">No AI contacts yet.</p>
            <button
              onClick={() => setOpen(true)}
              className="rounded-full bg-emerald-600 px-4 py-2 text-white shadow hover:bg-emerald-700"
            >
              Create your first contact
            </button>
          </div>
        ) : (
          <ul className="divide-y dark:divide-slate-700">
            {contacts.map(c => (
              <li key={c.id}>
                <Link to={`/chat/${c.id}`} className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    {c.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <div className="truncate font-medium">{c.name}</div>
                      <div className="truncate text-xs text-slate-500 dark:text-slate-400">{c.role}</div>
                      <span
                        className={
                          'ml-auto inline-flex items-center rounded-full px-2 py-0.5 text-xs ' +
                          (c.status === 'Thinking'
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-emerald-100 text-emerald-700')
                        }
                      >
                        {c.status}
                      </span>
                    </div>
                    <div className="truncate text-sm text-slate-600 dark:text-slate-300">{c.lastMessageSnippet ?? 'No messages yet'}</div>
                    {c.lastMessageAt && (
                      <div className="text-xs text-slate-400 dark:text-slate-500">
                        {formatDistanceToNow(new Date(c.lastMessageAt), { addSuffix: true })}
                      </div>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg hover:bg-emerald-700"
        aria-label="New contact"
      >
        <Plus className="h-6 w-6" />
      </button>

      <NewContactModal
        open={open}
        onClose={() => setOpen(false)}
        onCreated={(id) => {
          setOpen(false)
          navigate(`/chat/${id}`)
        }}
      />
    </div>
  )
}
