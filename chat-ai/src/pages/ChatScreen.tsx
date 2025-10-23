import { useEffect, useRef, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useChatStore } from '../store/chatStore'
import MessageBubble from '../components/MessageBubble'
import { ArrowLeft, Trash2, Pencil } from 'lucide-react'
import NewContactModal from '../components/NewContactModal'

export default function ChatScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const contact = useChatStore(s => s.contacts.find(c => c.id === id))
  const messages = useChatStore(s => (id ? s.messagesByContactId[id] ?? [] : []))
  const sendMessage = useChatStore(s => s.sendMessage)
  const deleteContact = useChatStore(s => s.deleteContact)

  const [input, setInput] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const [editOpen, setEditOpen] = useState(false)

  useEffect(() => {
    if (!contact) return
    // Scroll to bottom when messages change
    containerRef.current?.scrollTo({ top: containerRef.current.scrollHeight })
  }, [messages, contact])

  if (!contact) {
    return (
      <div className="flex h-full flex-col">
        <header className="flex items-center gap-2 border-b bg-white px-4 py-3">
          <Link to="/" className="-ml-1 rounded-full p-1 hover:bg-slate-100">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div className="font-medium">Not found</div>
        </header>
        <div className="flex flex-1 items-center justify-center text-slate-500">Contact not found.</div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col">
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
        <button onClick={() => navigate(-1)} className="-ml-1 rounded-full p-1 hover:bg-slate-100">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          {contact.name.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate font-medium">{contact.name}</div>
          <div className="truncate text-xs text-slate-500 dark:text-slate-400">{contact.role} · {contact.status}</div>
        </div>
        <button
          onClick={() => setEditOpen(true)}
          className="rounded-full p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700"
          aria-label="Edit contact"
        >
          <Pencil className="h-5 w-5" />
        </button>
        <button
          onClick={() => {
            if (confirm('Delete this contact? This will remove chat history.')) {
              deleteContact(contact.id)
              navigate('/')
            }
          }}
          className="rounded-full p-1 text-slate-500 hover:bg-red-50 hover:text-red-600 dark:text-slate-300 dark:hover:bg-red-900/30"
          aria-label="Delete contact"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </header>

      <div ref={containerRef} className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-3 py-3 dark:bg-slate-900">
        {messages.map(m => (
          <MessageBubble key={m.id} sender={m.sender} text={m.text} timestamp={m.timestamp} />
        ))}
        {contact.status === 'Thinking' && (
          <div className="flex items-end gap-2">
            <div className="rounded-2xl rounded-bl-none bg-white px-3 py-2 shadow dark:bg-slate-800">
              <div className="flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-.2s]"></span>
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400"></span>
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:.2s]"></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          const text = input.trim()
          if (!text) return
          sendMessage(contact.id, text)
          setInput('')
        }}
        className="flex items-end gap-2 border-t bg-white p-3 dark:border-slate-700 dark:bg-slate-800"
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={1}
          placeholder={`Message ${contact.name}`}
          className="max-h-40 flex-1 resize-none rounded-2xl border border-slate-200 bg-slate-50 px-3 py-2 outline-none focus:border-emerald-400 dark:border-slate-600 dark:bg-slate-900"
        />
        <button
          type="submit"
          className="rounded-full bg-emerald-600 px-4 py-2 text-white shadow hover:bg-emerald-700 disabled:opacity-50"
          disabled={!input.trim()}
        >
          Send
        </button>
      </form>

      <NewContactModal
        open={editOpen}
        contact={contact}
        onClose={() => setEditOpen(false)}
        onUpdated={() => setEditOpen(false)}
        onCreated={() => {}}
      />
    </div>
  )
}
