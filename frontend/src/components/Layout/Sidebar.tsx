import { Plus } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { SkillMeta } from '../../types'
import SkillAvatar from '../Skills/SkillAvatar'

interface Props {
  skills: SkillMeta[]
  onSkillClick?: (name: string) => void
}

export default function Sidebar({ skills, onSkillClick }: Props) {
  const navigate = useNavigate()

  return (
    <aside className="w-56 shrink-0 flex flex-col border-r border-zinc-800 bg-zinc-950 overflow-y-auto">
      <div className="p-3">
        <button
          onClick={() => navigate('/skills')}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-zinc-400
                     hover:text-zinc-100 hover:bg-zinc-800 transition-colors"
        >
          <Plus size={14} />
          New skill
        </button>
      </div>

      <div className="px-3 pb-2">
        <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 px-1">
          My Skills
        </p>
        {skills.length === 0 ? (
          <p className="text-xs text-zinc-600 px-1">No skills yet</p>
        ) : (
          <ul className="space-y-0.5">
            {skills.map((skill) => (
              <li key={skill.name}>
                <button
                  onClick={() => onSkillClick?.(skill.name)}
                  className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left
                             text-zinc-300 hover:text-zinc-100 hover:bg-zinc-800 transition-colors group"
                >
                  <SkillAvatar skill={skill} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium truncate">
                      {skill.display_name || skill.name}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  )
}
