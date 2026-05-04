import ChatWindow from '../components/Chat/ChatWindow'
import Sidebar from '../components/Layout/Sidebar'
import type { SkillMeta } from '../types'

interface Props {
  skills: SkillMeta[]
  onSkillChange: () => void
}

export default function ChatPage({ skills, onSkillChange }: Props) {
  return (
    <div className="flex flex-1 overflow-hidden">
      <Sidebar skills={skills} />
      <div className="flex-1 overflow-hidden">
        <ChatWindow skills={skills} onSkillChange={onSkillChange} />
      </div>
    </div>
  )
}
