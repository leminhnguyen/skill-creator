import { Trash2 } from 'lucide-react'
import type { SkillMeta } from '../../types'
import SkillAvatar from './SkillAvatar'

interface Props {
  skill: SkillMeta
  selected?: boolean
  onClick: () => void
  onDelete: () => void
}

export default function SkillCard({ skill, selected, onClick, onDelete }: Props) {
  return (
    <div
      onClick={onClick}
      className={`group flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-colors border ${
        selected
          ? 'bg-zinc-800 border-zinc-700'
          : 'bg-zinc-900/50 border-zinc-800/50 hover:bg-zinc-800/50 hover:border-zinc-700/50'
      }`}
    >
      <SkillAvatar skill={skill} />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-zinc-100 truncate">
            {skill.display_name || skill.name}
          </p>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete() }}
            className="opacity-0 group-hover:opacity-100 p-1 rounded text-zinc-500 hover:text-red-400
                       hover:bg-red-400/10 transition-all shrink-0"
          >
            <Trash2 size={13} />
          </button>
        </div>
        <p className="text-xs text-zinc-500 mt-0.5 font-mono">@{skill.name}</p>
        <p className="text-xs text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
          {skill.short_description || skill.description}
        </p>
      </div>
    </div>
  )
}
