import { useRef, useState, type KeyboardEvent } from 'react'
import { ArrowUp, Zap, Edit3, MessageCircle } from 'lucide-react'
import type { SkillMeta, ChatMode, MentionInfo } from '../../types'
import MentionDropdown from './MentionDropdown'

interface Props {
  skills: SkillMeta[]
  onSend: (text: string, mentionInfo: MentionInfo | null) => void
  disabled?: boolean
}

const EDIT_KEYWORDS = /^(edit|update|cập nhật|sửa|thay đổi|modify|change|fix|update)\b/i

function detectMention(text: string): MentionInfo | null {
  const match = text.match(/@([a-z0-9-]+)/)
  if (!match) return null
  const skill = match[1]
  const after = text.slice(match.index! + match[0].length).trim()
  const mode: ChatMode = EDIT_KEYWORDS.test(after) ? 'edit' : 'use'
  return { skill, mode }
}

interface DropdownState {
  visible: boolean
  query: string
  atIndex: number
}

export default function InputBar({ skills, onSend, disabled }: Props) {
  const [text, setText] = useState('')
  const [dropdown, setDropdown] = useState<DropdownState>({
    visible: false,
    query: '',
    atIndex: -1,
  })
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const mention = detectMention(text)

  const modeLabel: Record<ChatMode, { label: string; icon: React.ReactNode; color: string }> = {
    create: { label: 'Create skill', icon: <Zap size={11} />, color: 'text-accent' },
    edit: { label: `Edit @${mention?.skill}`, icon: <Edit3 size={11} />, color: 'text-blue-400' },
    use: { label: `Use @${mention?.skill}`, icon: <MessageCircle size={11} />, color: 'text-purple-400' },
  }

  const currentMode = mention ? mention.mode : 'create'
  const modeInfo = modeLabel[currentMode]

  const handleChange = (value: string) => {
    setText(value)
    const textarea = textareaRef.current
    if (!textarea) return

    const cursorPos = textarea.selectionStart ?? value.length
    const beforeCursor = value.slice(0, cursorPos)
    const atMatch = beforeCursor.match(/@([a-z0-9-]*)$/)

    if (atMatch) {
      setDropdown({ visible: true, query: atMatch[1], atIndex: beforeCursor.lastIndexOf('@') })
    } else {
      setDropdown({ visible: false, query: '', atIndex: -1 })
    }
  }

  const selectSkill = (skillName: string) => {
    const { atIndex } = dropdown
    const textarea = textareaRef.current
    const cursorPos = textarea?.selectionStart ?? text.length
    const before = text.slice(0, atIndex)
    const after = text.slice(cursorPos)
    const newText = `${before}@${skillName} ${after}`
    setText(newText)
    setDropdown({ visible: false, query: '', atIndex: -1 })
    setTimeout(() => {
      if (textarea) {
        const pos = atIndex + skillName.length + 2
        textarea.setSelectionRange(pos, pos)
        textarea.focus()
      }
    }, 0)
  }

  const submit = () => {
    const trimmed = text.trim()
    if (!trimmed || disabled) return
    onSend(trimmed, mention ?? null)
    setText('')
    setDropdown({ visible: false, query: '', atIndex: -1 })
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
    if (e.key === 'Escape') {
      setDropdown({ visible: false, query: '', atIndex: -1 })
    }
  }

  return (
    <div className="relative px-4 pb-4">
      {dropdown.visible && (
        <MentionDropdown
          skills={skills}
          query={dropdown.query}
          position={{ top: 0, left: 0 }}
          onSelect={selectSkill}
        />
      )}

      <div className="bg-zinc-900 border border-zinc-700 rounded-2xl overflow-hidden focus-within:border-zinc-500 transition-colors">
        {/* Mode indicator */}
        {text.trim() && (
          <div className={`flex items-center gap-1 px-4 pt-2 text-xs font-medium ${modeInfo.color}`}>
            {modeInfo.icon}
            {modeInfo.label}
          </div>
        )}

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message… Use @ to mention a skill"
          disabled={disabled}
          rows={1}
          className="w-full bg-transparent px-4 py-3 text-sm text-zinc-100 placeholder-zinc-500
                     resize-none outline-none disabled:opacity-50 max-h-40 overflow-y-auto"
          style={{ minHeight: '44px' }}
          onInput={(e) => {
            const el = e.currentTarget
            el.style.height = 'auto'
            el.style.height = `${Math.min(el.scrollHeight, 160)}px`
          }}
        />

        <div className="flex items-center justify-between px-3 pb-2">
          <p className="text-xs text-zinc-600">
            @ to mention a skill · Shift+Enter for newline
          </p>
          <button
            onClick={submit}
            disabled={!text.trim() || disabled}
            className="w-7 h-7 rounded-lg bg-accent hover:bg-accent-hover disabled:opacity-30
                       disabled:cursor-not-allowed flex items-center justify-center transition-colors"
          >
            <ArrowUp size={14} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  )
}
