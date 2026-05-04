import type { SkillMeta } from '../../types'
import SkillAvatar from '../Skills/SkillAvatar'

interface Props {
  skills: SkillMeta[]
  query: string
  position: { top: number; left: number }
  onSelect: (name: string) => void
}

export default function MentionDropdown({ skills, query, position, onSelect }: Props) {
  const filtered = skills
    .filter((s) => s.name.startsWith(query) || (s.display_name?.toLowerCase().includes(query)))
    .slice(0, 6)

  if (filtered.length === 0) return null

  return (
    <div
      className="absolute z-50 bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl overflow-hidden w-72"
      style={{ bottom: `${position.top}px`, left: `${position.left}px` }}
    >
      <div className="px-3 py-1.5 border-b border-zinc-800">
        <p className="text-xs text-zinc-500">Skills</p>
      </div>
      <ul>
        {filtered.map((skill) => (
          <li key={skill.name}>
            <button
              onMouseDown={(e) => { e.preventDefault(); onSelect(skill.name) }}
              className="w-full flex items-center gap-3 px-3 py-2.5 text-left hover:bg-zinc-800 transition-colors"
            >
              <SkillAvatar skill={skill} size="sm" />
              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-100 truncate">
                  {skill.display_name || skill.name}
                </p>
                <p className="text-xs text-zinc-500 truncate font-mono">@{skill.name}</p>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
