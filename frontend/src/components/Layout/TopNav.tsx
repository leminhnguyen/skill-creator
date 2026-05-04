import { Link, useLocation } from 'react-router-dom'
import { Sparkles, Library } from 'lucide-react'

export default function TopNav() {
  const { pathname } = useLocation()

  return (
    <header className="flex items-center justify-between px-4 h-12 border-b border-zinc-800 shrink-0 bg-zinc-950 z-10">
      <div className="flex items-center gap-2">
        <Sparkles size={18} className="text-accent" />
        <span className="font-semibold text-sm tracking-tight">Skill Creator</span>
      </div>

      <nav className="flex items-center gap-1">
        <Link
          to="/"
          className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
            pathname === '/'
              ? 'bg-zinc-800 text-zinc-100'
              : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
          }`}
        >
          Chat
        </Link>
        <Link
          to="/skills"
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors ${
            pathname === '/skills'
              ? 'bg-zinc-800 text-zinc-100'
              : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
          }`}
        >
          <Library size={14} />
          Skills
        </Link>
      </nav>
    </header>
  )
}
