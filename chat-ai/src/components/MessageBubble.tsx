import { format } from 'date-fns'
import type { Sender } from '../store/chatStore'

export default function MessageBubble({ sender, text, timestamp }: { sender: Sender; text: string; timestamp: number }) {
  const isUser = sender === 'user'
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={
          'max-w-[80%] rounded-2xl px-3 py-2 text-sm shadow ' +
          (isUser
            ? 'rounded-br-none bg-emerald-600 text-white'
            : 'rounded-bl-none bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-50')
        }
      >
        <div className="whitespace-pre-wrap break-words">{text}</div>
        <div className={`mt-1 text-[10px] ${isUser ? 'text-emerald-50/80' : 'text-slate-400 dark:text-slate-400'}`}>
          {format(new Date(timestamp), 'p')}
        </div>
      </div>
    </div>
  )
}
