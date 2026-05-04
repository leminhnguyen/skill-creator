import { useEffect, useRef, useState, useCallback } from 'react'
import { nanoid } from './nanoid'
import MessageBubble from './MessageBubble'
import InputBar from './InputBar'
import type { ChatMessage, MentionInfo, SkillMeta } from '../../types'

interface Props {
  skills: SkillMeta[]
  onSkillChange: () => void
}

export default function ChatWindow({ skills, onSkillChange }: Props) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hi! I'm your Skill Creator assistant. I can help you:\n\n" +
        "- **Create** a new skill — just describe what you want\n" +
        "- **Use** a skill — type `@skill-name` then your task\n" +
        "- **Edit** a skill — type `@skill-name edit` then describe changes",
    },
  ])
  const [isStreaming, setIsStreaming] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = useCallback(
    async (text: string, mentionInfo: MentionInfo | null) => {
      const userMsg: ChatMessage = { id: nanoid(), role: 'user', content: text }
      const assistantId = nanoid()
      const assistantMsg: ChatMessage = {
        id: assistantId,
        role: 'assistant',
        content: '',
        isStreaming: true,
      }

      setMessages((prev) => [...prev, userMsg, assistantMsg])
      setIsStreaming(true)

      const history = [...messages, userMsg]
        .filter((m) => !m.isStreaming)
        .map((m) => ({ role: m.role, content: m.content }))

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: history,
            mode: mentionInfo?.mode ?? 'create',
            mentioned_skill: mentionInfo?.skill ?? null,
          }),
        })

        if (!res.body) throw new Error('No response body')
        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n\n')
          buffer = lines.pop() ?? ''

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue
            const raw = line.slice(6)
            try {
              const event = JSON.parse(raw)
              handleEvent(event, assistantId)
            } catch {
              // ignore parse errors
            }
          }
        }
      } catch (err) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, content: `Error: ${err}`, isStreaming: false }
              : m
          )
        )
      } finally {
        setIsStreaming(false)
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, isStreaming: false } : m))
        )
      }
    },
    [messages]
  )

  function handleEvent(event: Record<string, unknown>, assistantId: string) {
    if (event.type === 'text') {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, content: m.content + (event.content as string) } : m
        )
      )
    } else if (event.type === 'skill_created' || event.type === 'skill_updated') {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                skillEvent: {
                  type: event.type as 'skill_created' | 'skill_updated',
                  name: event.name as string,
                  summary: event.summary as string,
                },
              }
            : m
        )
      )
      onSkillChange()
    } else if (event.type === 'validation_warning') {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: m.content + `\n\n> ⚠️ Validation: ${event.message}` }
            : m
        )
      )
    } else if (event.type === 'error') {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? { ...m, content: m.content + `\n\n> ❌ ${event.message}` }
            : m
        )
      )
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="max-w-3xl mx-auto">
          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          <div ref={bottomRef} />
        </div>
      </div>
      <div className="max-w-3xl mx-auto w-full">
        <InputBar skills={skills} onSend={sendMessage} disabled={isStreaming} />
      </div>
    </div>
  )
}
