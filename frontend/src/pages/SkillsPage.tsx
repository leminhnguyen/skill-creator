import { useState, useEffect } from 'react'
import { Plus, FolderOpen } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import type { SkillMeta, SkillDetail, FileNode } from '../types'
import { fetchSkillDetail, deleteSkill as apiDeleteSkill } from '../hooks/useSkills'
import SkillCard from '../components/Skills/SkillCard'
import FileTreeNode from '../components/Skills/FileTree'
import FileViewer from '../components/Skills/FileViewer'
import SkillAvatar from '../components/Skills/SkillAvatar'

interface Props {
  skills: SkillMeta[]
  onSkillChange: () => void
}

export default function SkillsPage({ skills, onSkillChange }: Props) {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<SkillMeta | null>(null)
  const [detail, setDetail] = useState<SkillDetail | null>(null)
  const [selectedFile, setSelectedFile] = useState<FileNode | null>(null)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  useEffect(() => {
    if (!selected) return
    setLoadingDetail(true)
    setSelectedFile(null)
    fetchSkillDetail(selected.name)
      .then(setDetail)
      .finally(() => setLoadingDetail(false))
  }, [selected])

  const handleDelete = async (name: string) => {
    await apiDeleteSkill(name)
    onSkillChange()
    if (selected?.name === name) {
      setSelected(null)
      setDetail(null)
    }
    setConfirmDelete(null)
  }

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Left panel — skill list */}
      <div className="w-72 border-r border-zinc-800 flex flex-col shrink-0 overflow-hidden">
        <div className="p-3 border-b border-zinc-800 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-300">My Skills</h2>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium
                       bg-accent/10 text-accent hover:bg-accent/20 transition-colors"
          >
            <Plus size={12} />
            New
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
          {skills.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-40 text-zinc-600 text-sm gap-2">
              <FolderOpen size={32} className="opacity-50" />
              <p>No skills yet</p>
              <button
                onClick={() => navigate('/')}
                className="text-xs text-accent hover:underline"
              >
                Create your first skill →
              </button>
            </div>
          ) : (
            skills.map((skill) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                selected={selected?.name === skill.name}
                onClick={() => setSelected(skill)}
                onDelete={() => setConfirmDelete(skill.name)}
              />
            ))
          )}
        </div>
      </div>

      {/* Right panel — detail */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {!selected ? (
          <div className="flex items-center justify-center flex-1 text-zinc-600 text-sm">
            Select a skill to view details
          </div>
        ) : loadingDetail ? (
          <div className="flex items-center justify-center flex-1">
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-3 border-b border-zinc-800 shrink-0">
              <SkillAvatar skill={selected} size="md" />
              <div>
                <h2 className="text-sm font-semibold text-zinc-100">
                  {selected.display_name || selected.name}
                </h2>
                <p className="text-xs text-zinc-500 font-mono">@{selected.name}</p>
              </div>
            </div>

            <div className="flex flex-1 overflow-hidden">
              {/* File tree */}
              <div className="w-52 border-r border-zinc-800 overflow-y-auto py-2 shrink-0">
                <p className="text-xs text-zinc-600 font-medium uppercase tracking-wider px-3 mb-1">
                  Files
                </p>
                {detail?.tree.children?.map((node) => (
                  <FileTreeNode
                    key={node.path}
                    node={node}
                    onSelect={setSelectedFile}
                    selectedPath={selectedFile?.path}
                  />
                ))}
              </div>

              {/* File viewer */}
              <div className="flex-1 overflow-hidden">
                <FileViewer file={selectedFile} />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Delete confirm modal */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 w-80 shadow-2xl">
            <h3 className="text-sm font-semibold text-zinc-100 mb-2">Delete skill?</h3>
            <p className="text-xs text-zinc-400 mb-4">
              <code className="text-zinc-300">@{confirmDelete}</code> will be permanently removed.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmDelete(null)}
                className="flex-1 px-3 py-2 rounded-lg text-xs font-medium bg-zinc-800
                           text-zinc-300 hover:bg-zinc-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(confirmDelete)}
                className="flex-1 px-3 py-2 rounded-lg text-xs font-medium bg-red-600/80
                           text-white hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
