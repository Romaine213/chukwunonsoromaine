import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { nanoid } from 'nanoid'

export type Sender = 'user' | 'ai'

export type Message = {
  id: string
  contactId: string
  sender: Sender
  text: string
  timestamp: number
}

export type ContactStatus = 'Online' | 'Thinking' | 'Idle'

export type Contact = {
  id: string
  name: string
  role: string
  personality: string
  status: ContactStatus
  lastMessageSnippet?: string
  lastMessageAt?: number
}

export type ChatState = {
  contacts: Contact[]
  messagesByContactId: Record<string, Message[]>
  activeContactId: string | null
  // actions
  createContact: (input: { name: string; role: string; personality: string }) => Contact
  updateContact: (id: string, updates: Partial<Omit<Contact, 'id'>>) => void
  deleteContact: (id: string) => void
  setActiveContact: (id: string | null) => void
  sendMessage: (contactId: string, text: string) => void
}

function generateAIReply(userText: string, contact: Contact): string {
  const prefix = `${contact.name} (${contact.role})`
  const style = contact.personality
  const reflections = [
    `I hear you saying: "${userText}".`,
    `That's interesting. Let's think about it together.`,
    `Here's a quick thought based on my style.`,
    `Curious! Tell me more about that.`,
  ]
  const line = reflections[Math.floor(Math.random() * reflections.length)]
  return `${prefix}: ${line} In a ${style} tone.`
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      contacts: [],
      messagesByContactId: {},
      activeContactId: null,

      createContact: ({ name, role, personality }) => {
        const newContact: Contact = {
          id: nanoid(),
          name,
          role,
          personality,
          status: 'Online',
          lastMessageSnippet: undefined,
          lastMessageAt: undefined,
        }
        set(state => ({ contacts: [newContact, ...state.contacts] }))
        return newContact
      },

      updateContact: (id, updates) => {
        set(state => ({
          contacts: state.contacts.map(c => (c.id === id ? { ...c, ...updates } : c)),
        }))
      },

      deleteContact: (id) => {
        set(state => {
          const { [id]: _removed, ...rest } = state.messagesByContactId
          return {
            contacts: state.contacts.filter(c => c.id !== id),
            messagesByContactId: rest,
            activeContactId: state.activeContactId === id ? null : state.activeContactId,
          }
        })
      },

      setActiveContact: (id) => set({ activeContactId: id }),

      sendMessage: (contactId, text) => {
        const state = get()
        const contact = state.contacts.find(c => c.id === contactId)
        if (!contact) return

        const userMsg: Message = {
          id: nanoid(),
          contactId,
          sender: 'user',
          text,
          timestamp: Date.now(),
        }

        set(prev => {
          const history = prev.messagesByContactId[contactId] ?? []
          return {
            messagesByContactId: {
              ...prev.messagesByContactId,
              [contactId]: [...history, userMsg],
            },
            contacts: prev.contacts.map(c =>
              c.id === contactId
                ? { ...c, lastMessageSnippet: text, lastMessageAt: userMsg.timestamp, status: 'Thinking' }
                : c,
            ),
          }
        })

        const delay = 1500 + Math.floor(Math.random() * 1500)
        setTimeout(() => {
          const latest = get()
          const contactLatest = latest.contacts.find(c => c.id === contactId)
          if (!contactLatest) return
          const replyText = generateAIReply(text, contactLatest)
          const aiMsg: Message = {
            id: nanoid(),
            contactId,
            sender: 'ai',
            text: replyText,
            timestamp: Date.now(),
          }
          set(prev => {
            const history = prev.messagesByContactId[contactId] ?? []
            return {
              messagesByContactId: {
                ...prev.messagesByContactId,
                [contactId]: [...history, aiMsg],
              },
              contacts: prev.contacts.map(c =>
                c.id === contactId
                  ? { ...c, lastMessageSnippet: replyText, lastMessageAt: aiMsg.timestamp, status: 'Online' }
                  : c,
              ),
            }
          })
        }, delay)
      },
    }),
    {
      name: 'chat-ai-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        contacts: state.contacts,
        messagesByContactId: state.messagesByContactId,
      }),
    },
  ),
)
