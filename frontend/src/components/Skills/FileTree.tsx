import { useState } from 'react'
import { ChevronRight, ChevronDown, FileText, Folder, FolderOpen, Code } from 'lucide-react'
import type { FileNode } from '../../types'

interface Props {
  node: FileNode
  depth?: number
  onSelect: (node: FileNode) => void
  selectedPath?: string
}

function getFileIcon(name: string) {
  if (name.endsWith('.py')) return <Code size={13} className="text-blue-400" />
  if (name.endsWith('.md')) return <FileText size={13} className="text-green-400" />
  if (name.endsWith('.yaml') || name.endsWith('.yml')) return <FileText size={13} className="text-yellow-400" />
  if (name.endsWith('.sh')) return <Code size={13} className="text-orange-400" />
  return <FileText size={13} className="text-zinc-400" />
}

export default function FileTreeNode({ node, depth = 0, onSelect, selectedPath }: Props) {
  const [open, setOpen] = useState(depth < 2)

  const indent = depth * 12

  if (node.type === 'file') {
    const isSelected = selectedPath === node.path
    return (
      <button
        onClick={() => onSelect(node)}
        className={`w-full flex items-center gap-1.5 py-1 px-2 rounded text-left text-xs transition-colors ${
          isSelected ? 'bg-zinc-700 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
        }`}
        style={{ paddingLeft: `${indent + 8}px` }}
      >
        {getFileIcon(node.name)}
        <span className="truncate">{node.name}</span>
      </button>
    )
  }

  // Directory
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-1 py-1 px-2 rounded text-left text-xs
                   text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
        style={{ paddingLeft: `${indent + 4}px` }}
      >
        {open ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
        {open ? (
          <FolderOpen size={13} className="text-zinc-500" />
        ) : (
          <Folder size={13} className="text-zinc-500" />
        )}
        <span className="font-medium">{node.name}</span>
      </button>
      {open && node.children && (
        <div>
          {node.children.map((child) => (
            <FileTreeNode
              key={child.path}
              node={child}
              depth={depth + 1}
              onSelect={onSelect}
              selectedPath={selectedPath}
            />
          ))}
        </div>
      )}
    </div>
  )
}
