import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { CheckCircle2, RefreshCw, AlertCircle, Bot, User } from 'lucide-react'
import type { ChatMessage } from '../../types'
import { useNavigate } from 'react-router-dom'

interface Props {
  message: ChatMessage
}

export default function MessageBubble({ message }: Props) {
  const navigate = useNavigate()

  if (message.role === 'user') {
    return (
      <div className="flex justify-end mb-4">
        <div className="flex items-start gap-2 max-w-[80%]">
          <div className="bg-zinc-800 border border-zinc-700 rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm text-zinc-100 leading-relaxed">
            <MessageContent content={message.content} />
          </div>
          <div className="w-7 h-7 rounded-full bg-zinc-700 flex items-center justify-center shrink-0 mt-0.5">
            <User size={13} className="text-zinc-300" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-start mb-4">
      <div className="flex items-start gap-2 max-w-[85%]">
        <div className="w-7 h-7 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0 mt-0.5">
          <Bot size={13} className="text-accent" />
        </div>
        <div className="space-y-2 min-w-0">
          {message.content && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl rounded-tl-sm px-4 py-2.5 text-sm text-zinc-100 leading-relaxed">
              <div className="prose prose-invert prose-sm max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {message.content + (message.isStreaming ? '▍' : '')}
                </ReactMarkdown>
              </div>
            </div>
          )}
          {message.isStreaming && !message.content && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          {message.skillEvent && (
            <SkillEventCard event={message.skillEvent} onNavigate={() => navigate('/skills')} />
          )}
        </div>
      </div>
    </div>
  )
}

function MessageContent({ content }: { content: string }) {
  // Highlight @mentions
  const parts = content.split(/(@[a-z0-9-]+)/g)
  return (
    <>
      {parts.map((part, i) =>
        /^@[a-z0-9-]+$/.test(part) ? (
          <span key={i} className="skill-chip mx-0.5">{part}</span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  )
}

function SkillEventCard({
  event,
  onNavigate,
}: {
  event: { type: string; name: string; summary: string }
  onNavigate: () => void
}) {
  const isCreated = event.type === 'skill_created'
  return (
    <div
      className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
        isCreated
          ? 'bg-green-950/30 border-green-800/40 hover:bg-green-950/50'
          : 'bg-blue-950/30 border-blue-800/40 hover:bg-blue-950/50'
      }`}
      onClick={onNavigate}
    >
      {isCreated ? (
        <CheckCircle2 size={16} className="text-green-400 shrink-0 mt-0.5" />
      ) : (
        <RefreshCw size={16} className="text-blue-400 shrink-0 mt-0.5" />
      )}
      <div>
        <p className={`text-sm font-semibold ${isCreated ? 'text-green-300' : 'text-blue-300'}`}>
          {isCreated ? 'Skill created' : 'Skill updated'}{' '}
          <code className="text-xs font-mono opacity-80">@{event.name}</code>
        </p>
        {event.summary && (
          <p className="text-xs text-zinc-400 mt-0.5">{event.summary}</p>
        )}
        <p className="text-xs text-zinc-500 mt-1">Click to view in Skills →</p>
      </div>
    </div>
  )
}

export function ValidationWarning({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-2 p-3 bg-yellow-950/30 border border-yellow-800/40 rounded-xl text-xs text-yellow-300">
      <AlertCircle size={14} className="shrink-0 mt-0.5" />
      <span>{message}</span>
    </div>
  )
}
