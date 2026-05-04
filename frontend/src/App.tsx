import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ChatPage from './pages/ChatPage'
import SkillsPage from './pages/SkillsPage'
import TopNav from './components/Layout/TopNav'
import { useSkills } from './hooks/useSkills'

export default function App() {
  const { skills, refetch } = useSkills()

  return (
    <BrowserRouter>
      <div className="flex flex-col h-screen bg-zinc-950">
        <TopNav />
        <div className="flex flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<ChatPage skills={skills} onSkillChange={refetch} />} />
            <Route path="/skills" element={<SkillsPage skills={skills} onSkillChange={refetch} />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}
