import type { SkillMeta } from '../../types'

interface Props {
  skill: SkillMeta
  size?: 'sm' | 'md' | 'lg'
}

function getInitials(name: string): string {
  return name
    .split('-')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

function getColor(name: string, brandColor?: string): string {
  if (brandColor) return brandColor
  const colors = [
    '#10a37f', '#3b82f6', '#8b5cf6', '#f59e0b',
    '#ef4444', '#ec4899', '#06b6d4', '#84cc16',
  ]
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash)
  return colors[Math.abs(hash) % colors.length]
}

export default function SkillAvatar({ skill, size = 'md' }: Props) {
  const color = getColor(skill.name, skill.brand_color)
  const initials = getInitials(skill.display_name || skill.name)
  const sizeClass = size === 'sm' ? 'w-6 h-6 text-xs' : size === 'lg' ? 'w-12 h-12 text-lg' : 'w-8 h-8 text-sm'

  return (
    <div
      className={`${sizeClass} rounded-lg flex items-center justify-center font-bold text-white shrink-0`}
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  )
}
